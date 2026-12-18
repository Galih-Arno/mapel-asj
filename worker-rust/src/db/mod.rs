use serde_json::{json, Value};
use worker::*;

pub mod grades;
pub mod modules;
pub mod students;

/// Eksekusi kueri SQL ke Neon PostgreSQL melalui HTTP Serverless API.
/// Menerima DATABASE_URL format: postgresql://user:pass@host/dbname?sslmode=require
pub async fn neon_query(
    database_url: &str,
    query: &str,
    params: Vec<Value>,
) -> Result<Vec<Value>> {
    // Ekstrak host dari DATABASE_URL untuk endpoint https://<host>/sql
    let after_at = database_url
        .split('@')
        .nth(1)
        .ok_or_else(|| Error::RustError("Format DATABASE_URL tidak valid".into()))?;
    let host = after_at
        .split('/')
        .next()
        .ok_or_else(|| Error::RustError("Host Neon tidak ditemukan".into()))?;
    let endpoint = format!("https://{}/sql", host);

    let body = json!({
        "query": query,
        "params": params,
    });

    let headers = Headers::new();
    headers.set("Content-Type", "application/json")?;
    headers.set("Neon-Connection-String", database_url)?;

    let mut init = RequestInit::new();
    init.with_method(Method::Post)
        .with_headers(headers)
        .with_body(Some(body.to_string().into()));

    let req = Request::new_with_init(&endpoint, &init)?;
    let mut res = Fetch::Request(req).send().await?;

    if res.status_code() >= 400 {
        let err_text = res.text().await.unwrap_or_default();
        return Err(Error::RustError(format!("Neon SQL error: {}", err_text)));
    }

    let json_val: Value = res.json().await?;
    let rows = json_val
        .get("rows")
        .and_then(|r| r.as_array())
        .cloned()
        .unwrap_or_default();

    Ok(rows)
}
