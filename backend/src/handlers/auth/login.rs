use axum::{Json, extract::State, http::StatusCode};
use mysql_async::{Pool, Row, prelude::Queryable};
use serde_json::json;
use std::sync::Arc;

use crate::{
    helpers::helper_response::{internal_error, not_found, unauthorized},
    models::users::row_to_user,
    schemas::auth::LoginPayload,
    utils::{argon2::verify_password, jwt::generate_token},
};

pub async fn login(
    State(pool): State<Arc<Pool>>,
    Json(payload): Json<LoginPayload>,
) -> (StatusCode, Json<serde_json::Value>) {
    let mut conn = match pool.get_conn().await {
        Ok(conn) => conn,
        Err(_) => return internal_error("Failed to connect to the database"),
    };

    let row: Option<Row> = match conn
        .exec_first(
            "SELECT id, username, email, password, created_at, updated_at FROM users WHERE username = ?",
            (payload.username.clone(),),
        )
        .await
    {
        Ok(row) => row,
        Err(_) => return internal_error("Query failed"),
    };

    let row = match row {
        Some(row) => row,
        None => return not_found("Username tidak ditemukan!"),
    };

    let user = row_to_user(row);

    if let Ok(true) = verify_password(&payload.password, &user.password) {
        if let Ok(token) = generate_token(user.id, user.username.clone()) {
            return (
                StatusCode::OK,
                Json(json!({
                    "token": token,
                    "data": {
                        "id": user.id,
                        "username": user.username,
                        "email": user.email,
                        "created_at": user.created_at.to_string(),
                        "updated_at": user.updated_at.to_string()
                    },
                    "message": "Login success",
                    "status": "success"
                })),
            );
        } else {
            return internal_error("Failed to generate token");
        }
    }

    unauthorized("Password salah!")
}
