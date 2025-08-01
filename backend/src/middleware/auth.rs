use axum::{
    Json, async_trait,
    extract::FromRequestParts,
    http::{StatusCode, request::Parts},
    response::{IntoResponse, Response},
};
use serde_json::json;

use crate::utils::jwt::verify_token;

#[allow(dead_code)]
pub struct AuthUser {
    pub user_id: u64,
    pub username: String,
}

// Custom rejection untuk bisa mengembalikan JSON
pub struct AuthError(pub StatusCode, pub serde_json::Value);

impl IntoResponse for AuthError {
    fn into_response(self) -> Response {
        let body = Json(self.1);
        (self.0, body).into_response()
    }
}

#[async_trait]
impl<S> FromRequestParts<S> for AuthUser
where
    S: Send + Sync,
{
    type Rejection = AuthError;

    async fn from_request_parts(parts: &mut Parts, _state: &S) -> Result<Self, Self::Rejection> {
        let auth_header = parts
            .headers
            .get("Authorization")
            .and_then(|v| v.to_str().ok());

        let token = match auth_header {
            Some(header) if header.starts_with("Bearer ") => {
                header.trim_start_matches("Bearer ").to_string()
            }
            _ => {
                return Err(AuthError(
                    StatusCode::UNAUTHORIZED,
                    json!({
                        "error": "Anda belum login",
                        "status": "error"
                    }),
                ));
            }
        };

        match verify_token(&token) {
            Ok(claims) => Ok(AuthUser {
                user_id: claims.user_id,
                username: claims.sub,
            }),
            Err(_) => Err(AuthError(
                StatusCode::UNAUTHORIZED,
                json!({
                    "error": "Token tidak valid atau kadaluarsa",
                    "status": "error"
                }),
            )),
        }
    }
}
