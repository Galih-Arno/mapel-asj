use serde_json::{json, Value};
use worker::*;

use crate::config::get_database_url;
use crate::db;
use crate::domain::quiz_bank;

pub async fn get_students(req: Request, env: Env) -> Result<Response> {
    let url = req.url()?;
    let kelas = url
        .query_pairs()
        .find(|(k, _)| k == "kelas")
        .map(|(_, v)| v.to_string())
        .unwrap_or_else(|| "XI TJKT 1".to_string());

    let db_url = get_database_url(&env)?;
    let students = db::students::list_by_kelas(&db_url, &kelas).await?;

    Response::from_json(&json!({ "kelas": kelas, "students": students }))
}

pub async fn get_modules(req: Request, env: Env) -> Result<Response> {
    let url = req.url()?;
    let kelas = url
        .query_pairs()
        .find(|(k, _)| k == "kelas")
        .map(|(_, v)| v.to_string())
        .unwrap_or_else(|| "XI TJKT 1".to_string());

    let db_url = get_database_url(&env)?;
    let modules = db::modules::list_with_access(&db_url, &kelas).await?;

    Response::from_json(&json!({ "kelas": kelas, "modules": modules }))
}

pub async fn get_student_progress(req: Request, env: Env) -> Result<Response> {
    let url = req.url()?;
    let nisn = url
        .query_pairs()
        .find(|(k, _)| k == "nisn")
        .map(|(_, v)| v.to_string())
        .unwrap_or_default();

    if nisn.is_empty() {
        return Response::error("Parameter nisn wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    let (quizzes, labs) = db::grades::get_student_progress(&db_url, &nisn).await?;
    let reflections = db::grades::get_reflections_by_nisn(&db_url, &nisn).await?;

    Response::from_json(&json!({
        "nisn": nisn,
        "quizzes": quizzes,
        "labs": labs,
        "reflections": reflections,
    }))
}

pub async fn get_quiz(kode_modul: &str) -> Result<Response> {
    match quiz_bank::get_questions(kode_modul) {
        Some(qs) => Response::from_json(&json!({
            "kode_modul": kode_modul.to_uppercase(),
            "questions": quiz_bank::to_public_json(&qs),
        })),
        None => Response::error("Bank soal untuk modul ini belum tersedia", 404),
    }
}

pub async fn submit_quiz(mut req: Request, env: Env) -> Result<Response> {
    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body
        .get("kode_modul")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_uppercase();
    let durasi_detik = body.get("durasi_detik").and_then(|v| v.as_i64()).unwrap_or(0) as i32;
    let pindah_tab = body.get("pindah_tab").and_then(|v| v.as_i64()).unwrap_or(0) as i32;
    let answers: Vec<i64> = body
        .get("answers")
        .and_then(|v| v.as_array())
        .map(|arr| arr.iter().map(|x| x.as_i64().unwrap_or(-1)).collect())
        .unwrap_or_default();

    if nisn.is_empty() || kode_modul.is_empty() {
        return Response::error("Data nisn dan kode_modul wajib diisi", 400);
    }

    let questions = match quiz_bank::get_questions(&kode_modul) {
        Some(q) => q,
        None => return Response::error("Modul kuis tidak ditemukan", 404),
    };

    let db_url = get_database_url(&env)?;
    if let Some(existing) = db::grades::has_quiz_attempt(&db_url, nisn, &kode_modul).await? {
        return Response::from_json(&json!({
            "status": "duplicate",
            "message": "Nilai kamu untuk modul ini sudah tercatat sebelumnya.",
            "skor": existing.get("skor"),
        }));
    }

    let device_id: String = body
        .get("device_id")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .chars()
        .take(64)
        .collect();
    if !db::grades::check_device_quota(&db_url, nisn, &kode_modul, &device_id).await? {
        return Response::from_json(&json!({
            "error": "Perangkat ini telah mencapai batas penggunaan untuk modul ini. Silakan kerjakan secara mandiri menggunakan perangkat masing-masing atau hubungi guru."
        }))
        .map(|r| r.with_status(403));
    }
    let skor = quiz_bank::grade_answers(&questions, &answers);
    db::grades::insert_quiz_log(&db_url, nisn, &kode_modul, skor, durasi_detik, pindah_tab, &device_id).await?;

    Response::from_json(&json!({
        "status": "saved",
        "skor": skor,
        "message": "Nilai berhasil tersimpan di jurnal guru!",
    }))
}

pub async fn submit_lab(mut req: Request, env: Env) -> Result<Response> {
    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body
        .get("kode_modul")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_uppercase();
    let skor = body.get("skor").and_then(|v| v.as_i64()).unwrap_or(0).clamp(0, 100) as i32;
    let misi_selesai = body
        .get("misi_selesai")
        .map(|v| v.to_string())
        .unwrap_or_else(|| "[]".to_string());

    if nisn.is_empty() || kode_modul.is_empty() {
        return Response::error("Data nisn dan kode_modul wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    if let Some(existing) = db::grades::has_lab_attempt(&db_url, nisn, &kode_modul).await? {
        return Response::from_json(&json!({
            "status": "duplicate",
            "message": "Skor lab kamu untuk modul ini sudah terkunci.",
            "skor": existing.get("skor"),
        }));
    }

    let device_id: String = body
        .get("device_id")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .chars()
        .take(64)
        .collect();
    if !db::grades::check_device_quota(&db_url, nisn, &kode_modul, &device_id).await? {
        return Response::from_json(&json!({
            "error": "Perangkat ini telah mencapai batas penggunaan untuk modul ini. Silakan kerjakan secara mandiri menggunakan perangkat masing-masing atau hubungi guru."
        }))
        .map(|r| r.with_status(403));
    }
    db::grades::insert_lab_log(&db_url, nisn, &kode_modul, skor, &misi_selesai, &device_id).await?;

    Response::from_json(&json!({
        "status": "saved",
        "skor": skor,
        "message": "Skor lab berhasil tersimpan!",
    }))
}

pub async fn submit_reflection(mut req: Request, env: Env) -> Result<Response> {
    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body
        .get("kode_modul")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_uppercase();
    let jawaban_esai = body
        .get("jawaban_esai")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim();

    if nisn.is_empty() || kode_modul.is_empty() || jawaban_esai.len() < 10 {
        return Response::error("Jawaban refleksi minimal 10 karakter.", 400);
    }

    let db_url = get_database_url(&env)?;
    let device_id: String = body
        .get("device_id")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim()
        .chars()
        .take(64)
        .collect();
    if !db::grades::check_device_quota(&db_url, nisn, &kode_modul, &device_id).await? {
        return Response::from_json(&json!({
            "error": "Perangkat ini telah mencapai batas penggunaan untuk modul ini. Silakan kerjakan secara mandiri menggunakan perangkat masing-masing atau hubungi guru."
        }))
        .map(|r| r.with_status(403));
    }
    db::grades::upsert_reflection(&db_url, nisn, &kode_modul, jawaban_esai, &device_id).await?;

    Response::from_json(&json!({
        "status": "saved",
        "message": "Jawaban refleksi berhasil tersimpan!",
    }))
}
