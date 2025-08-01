use std::sync::Arc;

use axum::{
    Router,
    routing::{get, post},
};
use mysql_async::Pool;

use crate::handlers::auth::{get::get_me, login::login, register::register};

pub fn routes() -> Router<Arc<Pool>> {
    Router::new()
        .route("/register", post(register))
        .route("/login", post(login))
        .route("/get/me", get(get_me))
}
