use serde_json::{json, Value};
use worker::*;

use crate::config::{get_database_url, get_guru_key};
use crate::db;
use crate::domain::grading::{calculate_final_score, predikat_kktp};

fn is_authorized(req: &Request, env: &Env) -> bool {
    let Ok(guru_key) = get_guru_key(env) else {
        return false;
    };
    if let Ok(Some(auth)) = req.headers().get("Authorization") {
        if let Some(token) = auth.strip_prefix("Bearer ") {
            return token.trim() == guru_key;
        }
    }
    false
}

pub async fn login(mut req: Request, env: Env) -> Result<Response> {
    let body: Value = req.json().await?;
    let password = body.get("password").and_then(|v| v.as_str()).unwrap_or("");
    let expected = get_guru_key(&env)?;

    if password != expected {
        return Response::from_json(&json!({ "ok": false, "error": "Password guru salah." }))
            .map(|r| r.with_status(401));
    }

    Response::from_json(&json!({ "ok": true, "token": expected }))
}

pub async fn set_module_access(mut req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let body: Value = req.json().await?;
    let kelas = body.get("kelas").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body.get("kode_modul").and_then(|v| v.as_str()).unwrap_or("");
    let is_unlocked = body.get("is_unlocked").and_then(|v| v.as_bool()).unwrap_or(false);

    if kelas.is_empty() || kode_modul.is_empty() {
        return Response::error("kelas dan kode_modul wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    db::grades::set_module_access(&db_url, kelas, kode_modul, is_unlocked).await?;
    Response::from_json(&json!({ "ok": true }))
}

pub async fn dashboard(req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let url = req.url()?;
    let kelas = url
        .query_pairs()
        .find(|(k, _)| k == "kelas")
        .map(|(_, v)| v.to_string())
        .unwrap_or_else(|| "XI TJKT 1".to_string());

    let db_url = get_database_url(&env)?;
    let modules = db::modules::list_with_access(&db_url, &kelas).await?;
    let (students, quiz_logs, lab_logs, manual_grades) =
        db::grades::get_dashboard_data(&db_url, &kelas).await?;
    let raw_reflections = db::grades::get_reflections_by_kelas(&db_url, &kelas).await?;
    let reflections: Vec<Value> = raw_reflections
        .into_iter()
        .map(|mut item| {
            let kode = item
                .get("kode_modul")
                .and_then(|v| v.as_str())
                .unwrap_or("");
            let esai = item
                .get("jawaban_esai")
                .and_then(|v| v.as_str())
                .unwrap_or("");
            let res = crate::domain::reflection_rubric::evaluate_reflection(kode, esai);
            if let Some(obj) = item.as_object_mut() {
                obj.insert("skor_indikatif".to_string(), json!(res.score));
                obj.insert("label_indikatif".to_string(), json!(res.label));
                obj.insert("kata_kunci_cocok".to_string(), json!(res.matched));
                obj.insert("kata_kunci_total".to_string(), json!(res.total));
            }
            item
        })
        .collect();

    Response::from_json(&json!({
        "kelas": kelas,
        "modules": modules,
        "students": students,
        "quizLogs": quiz_logs,
        "labLogs": lab_logs,
        "manualGrades": manual_grades,
        "reflections": reflections,
    }))
}

pub async fn manual_grade(mut req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_tp = body.get("kode_tp").and_then(|v| v.as_str()).unwrap_or("");
    let nilai = body.get("nilai").and_then(|v| v.as_i64()).unwrap_or(-1) as i32;

    if nisn.is_empty() || kode_tp.is_empty() || !(0..=100).contains(&nilai) {
        return Response::error("Payload tidak valid", 400);
    }

    let db_url = get_database_url(&env)?;
    db::grades::upsert_manual_grade(&db_url, nisn, kode_tp, nilai).await?;
    Response::from_json(&json!({ "ok": true }))
}

pub async fn reset_attempt(mut req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body.get("kode_modul").and_then(|v| v.as_str()).unwrap_or("");

    if nisn.is_empty() || kode_modul.is_empty() {
        return Response::error("nisn dan kode_modul wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    db::grades::delete_quiz_attempt(&db_url, nisn, kode_modul).await?;
    Response::from_json(&json!({ "ok": true }))
}

pub async fn reset_lab(mut req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body.get("kode_modul").and_then(|v| v.as_str()).unwrap_or("");

    if nisn.is_empty() || kode_modul.is_empty() {
        return Response::error("nisn dan kode_modul wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    db::grades::delete_lab_attempt(&db_url, nisn, kode_modul).await?;
    Response::from_json(&json!({ "ok": true }))
}

pub async fn reset_reflection(mut req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let body: Value = req.json().await?;
    let nisn = body.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
    let kode_modul = body.get("kode_modul").and_then(|v| v.as_str()).unwrap_or("");

    if nisn.is_empty() || kode_modul.is_empty() {
        return Response::error("nisn dan kode_modul wajib diisi", 400);
    }

    let db_url = get_database_url(&env)?;
    db::grades::delete_reflection(&db_url, nisn, kode_modul).await?;
    Response::from_json(&json!({ "ok": true }))
}



pub async fn export_csv(req: Request, env: Env) -> Result<Response> {
    if !is_authorized(&req, &env) {
        return Response::error("Unauthorized", 401);
    }

    let url = req.url()?;
    let kelas = url
        .query_pairs()
        .find(|(k, _)| k == "kelas")
        .map(|(_, v)| v.to_string())
        .unwrap_or_else(|| "XI TJKT 1".to_string());

    let db_url = get_database_url(&env)?;
    let (students, quiz_logs, lab_logs, manual_grades) =
        db::grades::get_dashboard_data(&db_url, &kelas).await?;

    let mut lines = vec!["No,NISN,Nama,Kelas,Kuis(25%),Lab(35%),STS(20%),SAS(20%),Nilai_Akhir,Predikat".to_string()];

    for s in students {
        let nisn = s.get("nisn").and_then(|v| v.as_str()).unwrap_or("");
        let no = s.get("no_absen").and_then(|v| v.as_i64()).unwrap_or(0);
        let nama = s.get("nama").and_then(|v| v.as_str()).unwrap_or("").replace('"', "\"\"");

        let q_scores: Vec<f64> = quiz_logs
            .iter()
            .filter(|q| q.get("nisn").and_then(|v| v.as_str()) == Some(nisn))
            .filter_map(|q| q.get("skor").and_then(|v| v.as_f64()))
            .collect();
        let avg_q: Option<f64> = if q_scores.is_empty() {
            None
        } else {
            Some(q_scores.iter().sum::<f64>() / q_scores.len() as f64)
        };

        let l_scores: Vec<f64> = lab_logs
            .iter()
            .filter(|l| l.get("nisn").and_then(|v| v.as_str()) == Some(nisn))
            .filter_map(|l| l.get("skor").and_then(|v| v.as_f64()))
            .collect();
        let avg_l: Option<f64> = if l_scores.is_empty() {
            None
        } else {
            Some(l_scores.iter().sum::<f64>() / l_scores.len() as f64)
        };

        let sts: Option<f64> = manual_grades
            .iter()
            .find(|g| g.get("nisn").and_then(|v| v.as_str()) == Some(nisn) && g.get("kode_tp").and_then(|v| v.as_str()) == Some("STS"))
            .and_then(|g| g.get("nilai").and_then(|v| v.as_f64()));

        let sas: Option<f64> = manual_grades
            .iter()
            .find(|g| g.get("nisn").and_then(|v| v.as_str()) == Some(nisn) && g.get("kode_tp").and_then(|v| v.as_str()) == Some("SAS"))
            .and_then(|g| g.get("nilai").and_then(|v| v.as_f64()));

        let na = calculate_final_score(avg_q, avg_l, sts, sas);
        let pred = na.map(predikat_kktp).unwrap_or("-");
        let fmt_opt = |v: Option<f64>| v.map(|n| format!("{:.0}", n)).unwrap_or_default();
        let na_str = na.map(|n| n.to_string()).unwrap_or_default();

        lines.push(format!(
            "{},\"{}\",\"{}\",\"{}\",{},{},{},{},{},{}",
            no,
            nisn,
            nama,
            kelas,
            fmt_opt(avg_q),
            fmt_opt(avg_l),
            fmt_opt(sts),
            fmt_opt(sas),
            na_str,
            pred
        ));
    }

    let headers = Headers::new();
    headers.set("Content-Type", "text/csv; charset=utf-8")?;
    headers.set("Content-Disposition", "attachment; filename=\"rekap-nilai-asj.csv\"")?;
    Ok(Response::ok(lines.join("\n"))?.with_headers(headers))
}


/// Mencegah CSV Formula Injection dengan memberi awalan kutip tunggal
/// pada sel teks yang diawali karakter '=', '+', '-', atau '@'.
#[allow(dead_code)]
fn csv_safe(val: &str) -> String {
    let trimmed = val.trim_start();
    let needs_prefix = matches!(trimmed.chars().next(), Some('=' | '+' | '-' | '@'));
    let escaped = val.replace('"', "\"\"");
    if needs_prefix {
        format!("'{}", escaped)
    } else {
        escaped
    }
}
