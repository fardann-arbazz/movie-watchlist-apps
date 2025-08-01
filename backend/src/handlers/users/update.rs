use std::sync::Arc;

use axum::{Json, extract::State, http::StatusCode};
use mysql_async::{Pool, prelude::Queryable};

use crate::{
    helpers::helper_response::{bad_request, internal_error, not_found, success},
    middleware::auth::AuthUser,
    schemas::users::{PasswordPayload, UsersPayload},
    utils::{
        argon2::{hash_password, verify_password},
        db::get_db_connection,
    },
};

// Function untuk update password
#[axum::debug_handler]
pub async fn update_password_users(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Json(payload): Json<PasswordPayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Validasi awal
    let current_password = payload.password.clone();
    let new_password = payload.new_password.clone();

    // Ambil data user berdasarkan id
    let query_get_user = r#"
        SELECT id, username, email, password FROM users WHERE id = ?
    "#;

    let result: Option<(u64, String, String, String)> = conn
        .exec_first(query_get_user, (&auth_user.user_id,))
        .await
        .map_err(|_| internal_error("Gagal mengambil data user"))?;

    let (id, username, email, hashed_db_password) = match result {
        Some(data) => data,
        None => return Err(not_found("User tidak ditemukan")),
    };

    // Verifikasi password lama
    if !verify_password(&current_password, &hashed_db_password).unwrap_or(false) {
        return Err(bad_request("Password lama salah"));
    }

    // Hash password baru
    let hashed_new_password =
        hash_password(&new_password).map_err(|_| internal_error("Gagal hashing password baru"))?;

    // Update password
    let query_update = r#"
        UPDATE users SET password = ? WHERE id = ?
    "#;

    conn.exec_drop(query_update, (&hashed_new_password, id))
        .await
        .map_err(|_| internal_error("Gagal update password"))?;

    let response = serde_json::json!({
        "id": id,
        "username": username,
        "email": email,
    });

    Ok((
        StatusCode::OK,
        success("Berhasil update password", response),
    ))
}

// Function untuk update users
#[axum::debug_handler]
pub async fn update_users(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Json(payload): Json<UsersPayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool)
        .await
        .map_err(|_| internal_error("Gagal connect ke database"))?;

    // Query check users
    let query_check_users = r#"
        SELECT id, username, email FROM users WHERE id = ?
    "#;

    // Check apakah users ada di database
    let existing_user: Result<Option<(u64, String, String)>, _> = conn
        .exec_first(query_check_users, (auth_user.user_id,))
        .await;

    match existing_user {
        Ok(Some((id, _, _))) => {
            // Update users
            let update_users = r#"
                UPDATE users SET username = ?, email = ? WHERE id = ?
            "#;

            let params = (&payload.username, &payload.email, id);

            let update_results = conn.exec_drop(update_users, params).await;

            match update_results {
                Ok(_) => {
                    let response = serde_json::json!({
                        "id": id,
                        "username": payload.username,
                        "email": payload.email
                    });

                    Ok((StatusCode::OK, success("Update users success", response)))
                }
                Err(_) => Err(internal_error("Failed update users")),
            }
        }
        Ok(None) => Err(not_found("Users tidak ditemukan")),
        Err(_) => Err(internal_error("Gagal connect ke database")),
    }
}
