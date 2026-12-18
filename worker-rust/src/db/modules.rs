use serde_json::{json, Value};
use worker::Result;

use super::neon_query;

pub async fn list_with_access(database_url: &str, kelas: &str) -> Result<Vec<Value>> {
    let sql = "SELECT m.kode_modul, m.tingkat, m.semester, m.judul, \
                      m.tp_kode, m.lingkup_materi, m.urutan, \
                      COALESCE(cma.is_unlocked, FALSE) AS is_unlocked, \
                      cma.unlocked_at \
               FROM modules m \
               LEFT JOIN class_module_access cma \
                 ON cma.kode_modul = m.kode_modul AND cma.kelas = $1 \
               ORDER BY m.urutan ASC";
    neon_query(database_url, sql, vec![json!(kelas)]).await
}
