use axum::{Json, http::StatusCode};
use serde::Serialize;
use serde_json::json;

use crate::schemas::pagination::PaginationMeta;

// Helper responses
pub fn internal_error(msg: &str) -> (StatusCode, Json<serde_json::Value>) {
    (
        StatusCode::INTERNAL_SERVER_ERROR,
        Json(json!({ "error": msg })),
    )
}

pub fn not_found(msg: &str) -> (StatusCode, Json<serde_json::Value>) {
    (StatusCode::NOT_FOUND, Json(json!({ "error": msg })))
}

pub fn bad_request(msg: &str) -> (StatusCode, Json<serde_json::Value>) {
    (StatusCode::BAD_REQUEST, Json(json!({ "error": msg })))
}

pub fn unauthorized(msg: &str) -> (StatusCode, Json<serde_json::Value>) {
    (
        StatusCode::UNAUTHORIZED,
        Json(json!({ "message": msg, "status": "invalid" })),
    )
}

pub fn success<T: Serialize>(message: &str, data: T) -> Json<serde_json::Value> {
    Json(json!({
        "message": message,
        "status": "success",
        "data": data
    }))
}

pub fn success_with_pagination<T: Serialize>(
    message: &str,
    data: Vec<T>,
    pagination: PaginationMeta,
) -> Json<serde_json::Value> {
    Json(json!({
        "message": message,
        "status": "success",
        "data": data,
        "pagination": pagination
    }))
}
