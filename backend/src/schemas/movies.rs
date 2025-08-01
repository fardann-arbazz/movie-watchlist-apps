use chrono::NaiveDateTime;
use mysql_async::Row;
use serde::{Deserialize, Serialize};
use validator::Validate;

use crate::models::movie::StatusMovie;

#[derive(Debug, Serialize, Deserialize)]
pub struct MoviesResponse {
    pub id: u64,
    pub title: String,
    pub description: String,
    pub status: StatusMovie,
    pub rating: Option<i32>,
    pub review: Option<String>,
    pub user_id: u64,
    pub username: String,
    pub created_at: NaiveDateTime,
    pub updated_at: NaiveDateTime,
}

pub fn row_to_movies(row: Row) -> MoviesResponse {
    let status_str: String = row.get("status").unwrap();
    let status_enum: StatusMovie = match status_str.as_str() {
        "WantToWatch" => StatusMovie::WantToWatch,
        "Watched" => StatusMovie::Watched,
        _ => panic!("Invalid status value in DB: {}", status_str),
    };

    MoviesResponse {
        id: row.get("id").unwrap(),
        title: row.get("title").unwrap(),
        description: row.get("description").unwrap(),
        status: status_enum,
        rating: row.get("rating").unwrap(),
        review: row.get("review").unwrap(),
        user_id: row.get("user_id").unwrap(),
        username: row.get("username").unwrap(),
        created_at: row.get::<NaiveDateTime, _>("created_at").unwrap(),
        updated_at: row.get::<NaiveDateTime, _>("updated_at").unwrap(),
    }
}

#[derive(Debug, Serialize, Deserialize, Validate)]
pub struct MoviePayload {
    #[validate(length(min = 3, max = 80, message = "Title harus antara 3-80 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub title: String,

    #[validate(length(min = 3, message = "Description harus lebih dari 0 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub description: String,

    pub status: String,

    pub rating: Option<f32>,

    pub review: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct StatusPayload {
    pub status: String,
}

#[derive(Debug, Serialize, Deserialize, Validate)]
pub struct UpdateRatingAndRatingPayload {
    pub rating: i32,

    #[validate(length(min = 2, message = "Review harus lebih dari 0 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub review: String,
}
