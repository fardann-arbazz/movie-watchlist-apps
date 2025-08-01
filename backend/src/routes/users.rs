use std::sync::Arc;

use axum::{Router, routing::put};
use mysql_async::Pool;

use crate::handlers::users::update::{update_password_users, update_users};

pub fn routes() -> Router<Arc<Pool>> {
    Router::new()
        .route("/update/password", put(update_password_users))
        .route("/users/update", put(update_users))
}
