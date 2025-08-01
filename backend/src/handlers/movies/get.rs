use std::sync::Arc;

use axum::{
    Json,
    extract::{Path, Query, State},
    http::StatusCode,
};
use mysql_async::{Pool, Row, prelude::Queryable};

use crate::{
    helpers::helper_response::{internal_error, success, success_with_pagination},
    middleware::auth::AuthUser,
    schemas::{
        movies::{MoviesResponse, row_to_movies},
        pagination::{Pagination, PaginationMeta},
    },
    utils::{calculate_pagination::calculate_pagination, db::get_db_connection},
};

// Funtion untuk get data movies berdasarkan status Watched
pub async fn get_all_movies(
    State(pool): State<Arc<Pool>>,
    Query(pagination): Query<Pagination>,
    auth_user: AuthUser,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Ambil value pagination
    let (page, limit, offset) = calculate_pagination(pagination.page, pagination.limit);

    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Search values
    let search_term = pagination.search.unwrap_or_default();
    let search_like = format!("%{}%", search_term);

    // Query untuk menghitung total
    let total_query = if search_term.is_empty() {
        "SELECT COUNT(*) FROM movies WHERE user_id = ? AND status = 'Watched'"
    } else {
        "SELECT COUNT(*) FROM movies WHERE title LIKE ? AND user_id = ? AND status = 'Watched'"
    };

    let total: u64 = if search_term.is_empty() {
        conn.exec_first(total_query, (&auth_user.user_id,))
            .await
            .unwrap_or(Some(0))
            .unwrap_or(0)
    } else {
        conn.exec_first(total_query, (&search_like, &auth_user.user_id))
            .await
            .unwrap_or(Some(0))
            .unwrap_or(0)
    };

    // Query untuk movie + join users
    let query_movies = if search_term.is_empty() {
        r#"
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m
    LEFT JOIN users u ON m.user_id = u.id
    WHERE m.user_id = ? AND m.status = 'Watched'
    LIMIT ? OFFSET ?
    "#
    } else {
        r#"
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m 
    LEFT JOIN users u ON m.user_id = u.id 
    WHERE m.title LIKE ? AND m.user_id = ? AND m.status = 'Watched'
    LIMIT ? OFFSET ?
    "#
    };

    let rows: Vec<Row> = if search_term.is_empty() {
        conn.exec(query_movies, (auth_user.user_id, limit, offset))
            .await
            .map_err(|_| internal_error("Gagal mengambil data movies"))?
    } else {
        conn.exec(
            query_movies,
            (&search_like, auth_user.user_id, limit, offset),
        )
        .await
        .map_err(|_| internal_error("Gagal mengambil data movies"))?
    };

    let movies: Vec<MoviesResponse> = rows.into_iter().map(row_to_movies).collect();

    // placeholder
    Ok((
        StatusCode::OK,
        success_with_pagination(
            "Get all movies successfully",
            movies,
            PaginationMeta {
                current_page: page,
                limit,
                total,
                total_pages: (total as f64 / limit as f64).ceil() as u64,
            },
        ),
    ))
}

// Funtion untuk get data movies berdasarkan status WantToWatch
pub async fn get_want_to_watch_movies(
    State(pool): State<Arc<Pool>>,
    Query(pagination): Query<Pagination>,
    auth_user: AuthUser,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Ambil value pagination
    let (page, limit, offset) = calculate_pagination(pagination.page, pagination.limit);

    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Search values
    let search_term = pagination.search.unwrap_or_default();
    let search_like = format!("%{}%", search_term);

    // Query untuk menghitung total
    let total_query = if search_term.is_empty() {
        "SELECT COUNT(*) FROM movies WHERE user_id = ? AND status = 'WantToWatch'"
    } else {
        "SELECT COUNT(*) FROM movies WHERE title LIKE ? AND user_id = ? AND status = 'WantToWatch'"
    };

    let total: u64 = if search_term.is_empty() {
        conn.exec_first(total_query, (&auth_user.user_id,))
            .await
            .unwrap_or(Some(0))
            .unwrap_or(0)
    } else {
        conn.exec_first(total_query, (&search_like, &auth_user.user_id))
            .await
            .unwrap_or(Some(0))
            .unwrap_or(0)
    };

    // Query untuk movie + join users
    let query_movies = if search_term.is_empty() {
        r#"
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m
    LEFT JOIN users u ON m.user_id = u.id
    WHERE m.user_id = ? AND m.status = 'WantToWatch'
    LIMIT ? OFFSET ?
    "#
    } else {
        r#"
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m 
    LEFT JOIN users u ON m.user_id = u.id 
    WHERE m.title LIKE ? AND m.user_id = ? AND m.status = 'WantToWatch'
    LIMIT ? OFFSET ?
    "#
    };

    let rows: Vec<Row> = if search_term.is_empty() {
        conn.exec(query_movies, (auth_user.user_id, limit, offset))
            .await
            .map_err(|_| internal_error("Gagal mengambil data movies"))?
    } else {
        conn.exec(
            query_movies,
            (&search_like, auth_user.user_id, limit, offset),
        )
        .await
        .map_err(|_| internal_error("Gagal mengambil data movies"))?
    };

    let movies: Vec<MoviesResponse> = rows.into_iter().map(row_to_movies).collect();

    Ok((
        StatusCode::OK,
        success_with_pagination(
            "Get all movies successfully",
            movies,
            PaginationMeta {
                current_page: page,
                limit,
                total,
                total_pages: (total as f64 / limit as f64).ceil() as u64,
            },
        ),
    ))
}

// Function untuk get data movies by id
#[axum::debug_handler]
pub async fn get_movies_by_id(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
    Path(movie_id): Path<u64>,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatakan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Query untuk get movies by id
    let query_movie = r#"
    SELECT m.id, m.title, m.description, m.status, m.rating, m.review, m.user_id, m.created_at, m.updated_at, u.username as username
    FROM movies m
    LEFT JOIN users u ON m.user_id = u.id
    WHERE m.user_id = ? AND m.id = ?
    "#;

    // Dapatakn data movies
    let movies = conn
        .exec_first(query_movie, (auth_user.user_id, movie_id))
        .await
        .map_err(|_| internal_error("Gagal mengambil data movies"))?;

    let response: Vec<MoviesResponse> = movies.into_iter().map(row_to_movies).collect();

    Ok((
        StatusCode::OK,
        success("Get movies by id success", response),
    ))
}
