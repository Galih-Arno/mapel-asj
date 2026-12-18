use worker::*;

pub fn get_database_url(env: &Env) -> Result<String> {
    env.secret("DATABASE_URL").map(|s| s.to_string())
}

pub fn get_guru_key(env: &Env) -> Result<String> {
    env.secret("GURU_KEY").map(|s| s.to_string())
}
