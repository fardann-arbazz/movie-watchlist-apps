use axum::http::StatusCode;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
pub enum AppError {
    Forbidden(&'static str),
    DatabaseError(&'static str),
}

#[allow(dead_code)]
impl AppError {
    pub fn status_code(&self) -> StatusCode {
        match self {
            AppError::Forbidden(_) => StatusCode::FORBIDDEN,
            AppError::DatabaseError(_) => StatusCode::INTERNAL_SERVER_ERROR,
        }
    }

    pub fn to_json(&self) -> serde_json::Value {
        match self {
            AppError::Forbidden(message) => serde_json::json!({
                    "error": message,
                    "status": "invalid"
            }),
            AppError::DatabaseError(message) => serde_json::json!({
                "error": message,
                "status": "invalid"
            }),
        }
    }
}
