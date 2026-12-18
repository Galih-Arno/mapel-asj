use serde_json::{json, Value};
use worker::Result;

use super::neon_query;

pub async fn list_by_kelas(database_url: &str, kelas: &str) -> Result<Vec<Value>> {
    let sql = "SELECT nisn, nis, nama, kelas, no_absen \
               FROM students \
               WHERE kelas = $1 \
               ORDER BY no_absen ASC";
    neon_query(database_url, sql, vec![json!(kelas)]).await
}
