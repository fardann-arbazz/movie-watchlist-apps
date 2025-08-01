use std::sync::Arc;

use axum::{Json, extract::State, http::StatusCode};
use mysql_async::{Pool, prelude::Queryable};
use validator::Validate;

use crate::{
    helpers::helper_response::internal_error,
    schemas::auth::RegisterPayload,
    utils::{argon2::hash_password, db::get_db_connection, jwt::generate_token},
};

#[axum::debug_handler]
pub async fn register(
    State(pool): State<Arc<Pool>>,
    Json(payload): Json<RegisterPayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Validasi input error
    if let Err(validations_error) = payload.validate() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({
                "error": validations_error,
                "status": "invalid"
            })),
        ));
    }

    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool)
        .await
        .map_err(|_| internal_error("Gagal mendapatkan koneksi database"))?;

    // Check username sudah ada atau belum
    let existing_users: Option<(u64,)> = conn
        .exec_first(
            "SELECT id FROM users WHERE username = ?",
            (payload.username.clone(),),
        )
        .await
        .map_err(|_| {
            return internal_error("Gagal memeriksa username");
        })?;

    if existing_users.is_some() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({
                "message": "Username sudah digunakan",
                "status": "invalid"
            })),
        ));
    }

    // Hash password input
    let hashed_password = hash_password(&payload.password)
        .map_err(|_| return internal_error("Gagal menghash password"))?;

    // Insert ke databse
    let resulst = conn
        .exec_drop(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            (&payload.username, &payload.email, hashed_password),
        )
        .await;

    // Generate token
    let inserted_id = conn
        .last_insert_id()
        .ok_or_else(|| internal_error("Gagal mendapatkan ID setelah insert user"))?;

    // Pastikan token berhasil digenerate
    let token = generate_token(inserted_id, payload.username.clone())
        .map_err(|err| internal_error(&format!("Gagal generate token: {}", err)))?;

    match resulst {
        Ok(_) => Ok((
            StatusCode::CREATED,
            Json(serde_json::json!({
                "message": "Register successfully",
                "status": "success",
                "token": token,
                "data": {
                    "id": conn.last_insert_id(),
                    "username": &payload.username,
                    "email": &payload.email
                }
            })),
        )),

        Err(_) => Err((
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({
                "error": "Register failed",
                "status": "error"
            })),
        )),
    }
}
