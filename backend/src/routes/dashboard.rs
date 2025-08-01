use std::sync::Arc;

use axum::{Router, routing::get};
use mysql_async::Pool;

use crate::handlers::dashboard::get::get_data_count;

pub fn routes() -> Router<Arc<Pool>> {
    Router::new().route("/dashboard", get(get_data_count))
}
