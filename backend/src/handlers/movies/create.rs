use std::sync::Arc;

use axum::{Json, extract::State, http::StatusCode};
use mysql_async::{Pool, prelude::Queryable};
use serde_json::json;
use validator::Validate;

use crate::{
    helpers::helper_response::{bad_request, internal_error, not_found, success},
    middleware::auth::AuthUser,
    schemas::movies::MoviePayload,
    utils::db::get_db_connection,
};

#[axum::debug_handler]
pub async fn movie_store(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Json(payload): Json<MoviePayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Validasi input
    if let Err(validation_errors) = payload.validate() {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({
                "error": validation_errors,
                "status": "invalid"
            })),
        ));
    }

    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Query untuk mengecek movie sudah ada atau belum
    let existing_movie: Option<(u64,)> = conn
        .exec_first(
            "SELECT id FROM movies WHERE title = ?",
            (payload.title.clone(),),
        )
        .await
        .map_err(|_| return not_found("Movies tidak ditemukan"))?;

    if existing_movie.is_some() {
        return Err(bad_request("Movies sudah ada"));
    }

    // Query untuk insert ke database
    let results = conn
    .exec_drop(
        "INSERT INTO movies (user_id, title, description, status, rating, review) VALUES (?, ?, ?, ?, ?, ?)", 
        (
            &auth_user.user_id,
            &payload.title,
            &payload.description,
            &payload.status,
            &payload.rating,
            &payload.review
        ),
    ).await;

    // Response
    let response_json = json!({
        "id": conn.last_insert_id(),
        "title": &payload.title,
        "description": &payload.description,
        "status": &payload.status,
        "rating": &payload.rating,
        "review": &payload.review
    });

    match results {
        Ok(_) => Ok((
            StatusCode::CREATED,
            success("Created movies successfully", response_json),
        )),
        Err(_) => Err(internal_error("Created movies failed!")),
    }
}
