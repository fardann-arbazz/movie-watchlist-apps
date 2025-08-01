use std::sync::Arc;

use axum::{
    Json,
    extract::{Path, State},
    http::StatusCode,
};
use mysql_async::{Pool, Row, prelude::Queryable};

use crate::{
    helpers::helper_response::{internal_error, not_found, success},
    middleware::auth::AuthUser,
    models::movie::StatusMovie,
    schemas::movies::{StatusPayload, UpdateRatingAndRatingPayload, row_to_movies},
    utils::db::get_db_connection,
};

// Funtion untuk update rating and review
#[axum::debug_handler]
pub async fn update_rating_review_movie(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Path(movie_id): Path<u64>,
    Json(payload): Json<UpdateRatingAndRatingPayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool)
        .await
        .map_err(|_| internal_error("Gagal connect ke database"))?;

    // Query check movie
    let query_check_movie = r#" 
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m
    LEFT JOIN users u ON m.user_id = u.id
    WHERE m.user_id = ? AND m.id = ?
    "#;

    // Ambil 1 movie
    let row_opt: Option<Row> = conn
        .exec_first(query_check_movie, (auth_user.user_id, movie_id))
        .await
        .map_err(|_| internal_error("Gagal mengambil data movie"))?;

    // Check apakah movie ada di database
    let row = match row_opt {
        Some(r) => r,
        None => return Err(not_found("Movie tidak ditemukan")),
    };

    // Convert ke struct
    let mut movies = row_to_movies(row);

    // Update data di DB
    let query_update = "UPDATE movies SET rating = ?, review = ? WHERE id = ?";
    conn.exec_drop(query_update, (&payload.rating, &payload.review, movie_id))
        .await
        .map_err(|_| internal_error("Gagal update movie"))?;

    movies.rating = Some(payload.rating);
    movies.review = Some(payload.review.clone());

    Ok((StatusCode::OK, success("Update movie success", movies)))
}

// Function untuk update status
#[axum::debug_handler]
pub async fn update_status_movie(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Path(movie_id): Path<u64>,
    Json(payload): Json<StatusPayload>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Query check movie
    let query_check_movie = r#" 
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m
    LEFT JOIN users u ON m.user_id = u.id
    WHERE m.user_id = ? AND m.id = ?
    "#;

    // Ambil 1 movie
    let row_opt: Option<Row> = conn
        .exec_first(query_check_movie, (auth_user.user_id, movie_id))
        .await
        .map_err(|_| internal_error("Gagal mengambil data movie"))?;

    // Check apakah movie ada di database
    let row = match row_opt {
        Some(r) => r,
        None => return Err(not_found("Movie tidak ditemukan")),
    };

    // Convert ke struct MovieReponse
    let mut movies = row_to_movies(row);

    // Update status di DB
    let query_update_status = "UPDATE movies SET status = ? WHERE id = ?";
    conn.exec_drop(query_update_status, (&payload.status, movie_id))
        .await
        .map_err(|_| internal_error("Gagal update staus movie"))?;

    movies.status = StatusMovie::try_from(payload.status.clone())
        .map_err(|_| internal_error("Status tidak valid"))?;

    Ok((
        StatusCode::OK,
        success("Update status movie success", movies),
    ))
}
