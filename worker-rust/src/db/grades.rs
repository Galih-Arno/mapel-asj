use serde_json::{json, Value};
use worker::Result;

use super::neon_query;

pub async fn get_student_progress(db_url: &str, nisn: &str) -> Result<(Vec<Value>, Vec<Value>)> {
    let quizzes = neon_query(
        db_url,
        "SELECT kode_modul, skor, created_at FROM quiz_logs WHERE nisn = $1",
        vec![json!(nisn)],
    )
    .await?;

    let labs = neon_query(
        db_url,
        "SELECT kode_modul, skor_lab AS skor, created_at FROM lab_logs WHERE nisn = $1",
        vec![json!(nisn)],
    )
    .await?;

    Ok((quizzes, labs))
}

pub async fn has_quiz_attempt(db_url: &str, nisn: &str, kode_modul: &str) -> Result<Option<Value>> {
    let rows = neon_query(
        db_url,
        "SELECT skor, created_at FROM quiz_logs WHERE nisn = $1 AND kode_modul = $2",
        vec![json!(nisn), json!(kode_modul)],
    )
    .await?;
    Ok(rows.into_iter().next())
}

pub async fn insert_quiz_log(
    db_url: &str,
    nisn: &str,
    kode_modul: &str,
    skor: i32,
    durasi_detik: i32,
    pindah_tab: i32,
) -> Result<()> {
    neon_query(
        db_url,
        "INSERT INTO quiz_logs (nisn, kode_modul, skor, percobaan_ke, durasi_detik, pindah_tab) \
         VALUES ($1, $2, $3, 1, $4, $5)",
        vec![
            json!(nisn),
            json!(kode_modul),
            json!(skor),
            json!(durasi_detik),
            json!(pindah_tab),
        ],
    )
    .await?;
    Ok(())
}

pub async fn has_lab_attempt(db_url: &str, nisn: &str, kode_modul: &str) -> Result<Option<Value>> {
    let rows = neon_query(
        db_url,
        "SELECT skor_lab AS skor, created_at FROM lab_logs WHERE nisn = $1 AND kode_modul = $2",
        vec![json!(nisn), json!(kode_modul)],
    )
    .await?;
    Ok(rows.into_iter().next())
}

pub async fn insert_lab_log(
    db_url: &str,
    nisn: &str,
    kode_modul: &str,
    skor: i32,
    misi_selesai: &str,
) -> Result<()> {
    neon_query(
        db_url,
        "INSERT INTO lab_logs (nisn, kode_modul, skor, misi_selesai) \
         VALUES ($1, $2, $3, $4)",
        vec![json!(nisn), json!(kode_modul), json!(skor), json!(misi_selesai)],
    )
    .await?;
    Ok(())
}

pub async fn set_module_access(
    db_url: &str,
    kelas: &str,
    kode_modul: &str,
    is_unlocked: bool,
) -> Result<()> {
    neon_query(
        db_url,
        "INSERT INTO class_module_access (kelas, kode_modul, is_unlocked, unlocked_at) \
         VALUES ($1, $2, $3, CASE WHEN $3 THEN NOW() ELSE NULL END) \
         ON CONFLICT (kelas, kode_modul) DO UPDATE SET \
           is_unlocked = EXCLUDED.is_unlocked, \
           unlocked_at = EXCLUDED.unlocked_at",
        vec![json!(kelas), json!(kode_modul), json!(is_unlocked)],
    )
    .await?;
    Ok(())
}

pub async fn upsert_manual_grade(
    db_url: &str,
    nisn: &str,
    kode_tp: &str,
    nilai: i32,
) -> Result<()> {
    neon_query(
        db_url,
        "INSERT INTO teacher_grades (nisn, kode_tp, nilai, updated_at) \
         VALUES ($1, $2, $3, NOW()) \
         ON CONFLICT (nisn, kode_tp) DO UPDATE SET \
           nilai = EXCLUDED.nilai, \
           updated_at = NOW()",
        vec![json!(nisn), json!(kode_tp), json!(nilai)],
    )
    .await?;
    Ok(())
}

pub async fn delete_quiz_attempt(db_url: &str, nisn: &str, kode_modul: &str) -> Result<()> {
    neon_query(
        db_url,
        "DELETE FROM quiz_logs WHERE nisn = $1 AND kode_modul = $2",
        vec![json!(nisn), json!(kode_modul)],
    )
    .await?;
    Ok(())
}

pub async fn get_dashboard_data(
    db_url: &str,
    kelas: &str,
) -> Result<(Vec<Value>, Vec<Value>, Vec<Value>, Vec<Value>)> {
    let students = neon_query(
        db_url,
        "SELECT nisn, nis, nama, kelas, no_absen FROM students WHERE kelas = $1 ORDER BY no_absen ASC",
        vec![json!(kelas)],
    )
    .await?;

    let quiz_logs = neon_query(
        db_url,
        "SELECT q.nisn, q.kode_modul, q.skor, q.durasi_detik, q.pindah_tab, q.created_at \
         FROM quiz_logs q JOIN students s ON s.nisn = q.nisn WHERE s.kelas = $1",
        vec![json!(kelas)],
    )
    .await?;

    let lab_logs = neon_query(
        db_url,
        "SELECT l.nisn, l.kode_modul, l.skor_lab AS skor, l.created_at \
         FROM lab_logs l JOIN students s ON s.nisn = l.nisn WHERE s.kelas = $1",
        vec![json!(kelas)],
    )
    .await?;

    let manual_grades = neon_query(
        db_url,
        "SELECT g.nisn, g.kode_tp, g.nilai \
         FROM teacher_grades g JOIN students s ON s.nisn = g.nisn WHERE s.kelas = $1",
        vec![json!(kelas)],
    )
    .await?;

    Ok((students, quiz_logs, lab_logs, manual_grades))
}

pub async fn get_reflections_by_nisn(db_url: &str, nisn: &str) -> Result<Vec<Value>> {
    neon_query(
        db_url,
        "SELECT kode_modul, jawaban_esai, created_at FROM reflections WHERE nisn = $1",
        vec![json!(nisn)],
    )
    .await
}

pub async fn get_reflections_by_kelas(db_url: &str, kelas: &str) -> Result<Vec<Value>> {
    neon_query(
        db_url,
        "SELECT r.nisn, r.kode_modul, r.jawaban_esai, r.created_at          FROM reflections r JOIN students s ON s.nisn = r.nisn WHERE s.kelas = $1",
        vec![json!(kelas)],
    )
    .await
}

pub async fn upsert_reflection(
    db_url: &str,
    nisn: &str,
    kode_modul: &str,
    jawaban_esai: &str,
) -> Result<()> {
    neon_query(
        db_url,
        "INSERT INTO reflections (nisn, kode_modul, jawaban_esai, updated_at)          VALUES ($1, $2, $3, NOW())          ON CONFLICT (nisn, kode_modul) DO UPDATE SET            jawaban_esai = EXCLUDED.jawaban_esai,            updated_at = NOW()",
        vec![json!(nisn), json!(kode_modul), json!(jawaban_esai)],
    )
    .await?;
    Ok(())
}

pub async fn delete_lab_attempt(db_url: &str, nisn: &str, kode_modul: &str) -> Result<()> {
    let sql = "DELETE FROM lab_logs WHERE nisn = $1 AND kode_modul = $2";
    neon_query(db_url, sql, vec![json!(nisn), json!(kode_modul)]).await?;
    Ok(())
}

pub async fn delete_reflection(db_url: &str, nisn: &str, kode_modul: &str) -> Result<()> {
    let sql = "DELETE FROM reflections WHERE nisn = $1 AND kode_modul = $2";
    neon_query(db_url, sql, vec![json!(nisn), json!(kode_modul)]).await?;
    Ok(())
}
