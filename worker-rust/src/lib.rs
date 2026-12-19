use worker::*;

mod config;
mod db;
mod domain;
mod handlers;
mod router;

#[event(fetch)]
pub async fn main(req: Request, env: Env, _ctx: Context) -> Result<Response> {
    if req.method() == Method::Options {
        return Ok(with_cors(Response::empty()?));
    }

    let res = router::dispatch(req, env).await?;
    Ok(with_cors(res))
}

fn with_cors(mut res: Response) -> Response {
    let headers = res.headers_mut();
    let _ = headers.set("Access-Control-Allow-Origin", "https://galih-arno.github.io");
    let _ = headers.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    let _ = headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res
}
