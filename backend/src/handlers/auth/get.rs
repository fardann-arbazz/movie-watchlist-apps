use std::sync::Arc;

use axum::{Json, extract::State, http::StatusCode};
use chrono::NaiveDateTime;
use mysql_async::{Pool, Row, prelude::Queryable};

use crate::{
    helpers::helper_response::{not_found, success},
    middleware::auth::AuthUser,
    utils::db::get_db_connection,
};

pub async fn get_me(
    State(pool): State<Arc<Pool>>,
    AuthUser {
        user_id,
        username: _,
    }: AuthUser,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Dapatkan users
    let user_row = conn
        .exec_first::<Row, _, _>(
            "SELECT id, username, email, created_at, updated_at FROM users WHERE id = ?",
            (user_id,),
        )
        .await;

    match user_row {
        Ok(Some(row)) => {
            let (id, username, email, created_at, updated_at): (
                u64,
                String,
                String,
                NaiveDateTime,
                NaiveDateTime,
            ) = mysql_async::from_row(row);

            let response_user = serde_json::json!({
                "id": id,
                "username": username,
                "email": email,
                "created_at": created_at.to_string(),
                "updated_at": updated_at.to_string()
            });

            Ok((
                StatusCode::OK,
                success("Get data users by id success", response_user),
            ))
        }
        Ok(None) => Err(not_found("Users not found")),
        Err(_) => {
            let error_json = serde_json::json!({
                "message": "Gagal mengambil data users",
                "status": "error"
            });

            Err((StatusCode::INTERNAL_SERVER_ERROR, Json(error_json)))
        }
    }
}
