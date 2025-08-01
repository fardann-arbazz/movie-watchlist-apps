use std::sync::Arc;

use axum::{
    Router,
    routing::{get, post, put},
};
use mysql_async::Pool;

use crate::handlers::movies::{
    create::movie_store,
    get::{get_all_movies, get_movies_by_id, get_want_to_watch_movies},
    update::{update_rating_review_movie, update_status_movie},
};

pub fn routes() -> Router<Arc<Pool>> {
    Router::new()
        .route("/movies/watched", get(get_all_movies))
        .route("/movies/want-to-watch", get(get_want_to_watch_movies))
        .route("/movies", post(movie_store))
        .route("/movies/:id", get(get_movies_by_id))
        .route("/movies/:id/status", put(update_status_movie))
        .route("/movies/:id/rating-review", put(update_rating_review_movie))
}
