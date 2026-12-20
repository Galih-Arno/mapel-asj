use worker::*;
use crate::handlers;

pub async fn dispatch(req: Request, env: Env) -> Result<Response> {
    let path = req.path();
    let method = req.method();

    if method == Method::Get {
        if let Some(kode) = path.strip_prefix("/api/quiz/") {
            return handlers::public::get_quiz(kode).await;
        }
    }

    match (method, path.as_str()) {
        (Method::Get, "/api/health") => Response::ok("ASJ Lab Studio API v3.0 (Rust WASM)"),
        (Method::Get, "/api/students") => handlers::public::get_students(req, env).await,
        (Method::Get, "/api/modules") => handlers::public::get_modules(req, env).await,
        (Method::Get, "/api/student/progress") => handlers::public::get_student_progress(req, env).await,
        (Method::Post, "/api/submit") => handlers::public::submit_quiz(req, env).await,
        (Method::Post, "/api/lab-submit") => handlers::public::submit_lab(req, env).await,
        (Method::Post, "/api/reflection-submit") => handlers::public::submit_reflection(req, env).await,

        (Method::Post, "/api/guru/login") => handlers::guru::login(req, env).await,
        (Method::Post, "/api/guru/module-access") => handlers::guru::set_module_access(req, env).await,
        (Method::Get, "/api/guru/dashboard") => handlers::guru::dashboard(req, env).await,
        (Method::Post, "/api/guru/manual-grade") => handlers::guru::manual_grade(req, env).await,
        (Method::Delete, "/api/guru/reset-attempt") => handlers::guru::reset_attempt(req, env).await,
        (Method::Delete, "/api/guru/reset-lab") => handlers::guru::reset_lab(req, env).await,
        (Method::Delete, "/api/guru/reset-reflection") => handlers::guru::reset_reflection(req, env).await,
        (Method::Get, "/api/export-csv") => handlers::guru::export_csv(req, env).await,

        _ => Response::error("Endpoint tidak ditemukan", 404),
    }
}
