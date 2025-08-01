use std::sync::Arc;

use axum::{Json, extract::State, http::StatusCode};
use mysql_async::{Pool, prelude::Queryable};

use crate::{
    helpers::helper_response::{internal_error, success},
    middleware::auth::AuthUser,
    utils::db::get_db_connection,
};

// Function untuk get data
pub async fn get_data_count(
    State(pool): State<Arc<Pool>>,
    auth_user: AuthUser,
) -> Result<(StatusCode, Json<serde_json::Value>), (StatusCode, Json<serde_json::Value>)> {
    // Dapatkan koneksi database
    let mut conn = get_db_connection(&pool).await?;

    // Query
    let query_total_movies = "SELECT COUNT(*) FROM movies WHERE user_id = ?";
    let query_total_movies_watched =
        "SELECT COUNT(*) FROM movies WHERE status = 'Watched' AND user_id = ?";
    let query_total_movies_want =
        "SELECT COUNT(*) FROM movies WHERE status = 'WantToWatch' AND user_id = ?";
    let query_average_rating =
        "SELECT AVG(rating) FROM movies WHERE user_id = ? AND rating IS NOT NULL";

    // Total Movies
    let total_movies: u64 = conn
        .exec_first(query_total_movies, (&auth_user.user_id,))
        .await
        .map_err(|_| internal_error("Gagal mendapatkan data count movies"))?
        .unwrap_or(0);

    // Total movies watched
    let total_movies_watched: u64 = conn
        .exec_first(query_total_movies_watched, (&auth_user.user_id,))
        .await
        .map_err(|_| internal_error("Gagal mendapatkan data count movies watched"))?
        .unwrap_or(0);

    // Total movies want to watch
    let total_movies_want_to_watch: u64 = conn
        .exec_first(query_total_movies_want, (&auth_user.user_id,))
        .await
        .map_err(|_| internal_error("Gagal mendapatkan data count movies want to watch"))?
        .unwrap_or(0);

    // Average rating
    let average_rating: Option<f64> = conn
        .exec_first(query_average_rating, (&auth_user.user_id,))
        .await
        .map_err(|_| internal_error("Gagal mendapatkan average rating"))?;

    // Hitung persentase
    let percent_watched = if total_movies > 0 {
        (total_movies_watched as f64 / total_movies as f64) * 100.0
    } else {
        0.0
    };

    let response_json = serde_json::json!({
        "total_movies": total_movies,
        "total_movies_watched": total_movies_watched,
        "total_movies_want_to_watch": total_movies_want_to_watch,
        "average_rating": average_rating.unwrap_or(0.0),
        "percent_watched": format!("{:.2}%", percent_watched)
    });

    Ok((StatusCode::OK, success("Get data all count", response_json)))
}
