use chrono::NaiveDateTime;
use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum StatusMovie {
    WantToWatch,
    Watched,
}

#[allow(dead_code)]
impl StatusMovie {
    pub fn from_str(s: &str) -> Self {
        match s {
            "WantToWatch" => StatusMovie::WantToWatch,
            "Watched" => StatusMovie::Watched,
            _ => StatusMovie::WantToWatch, // fallback
        }
    }
}

impl TryFrom<String> for StatusMovie {
    type Error = ();

    fn try_from(value: String) -> Result<Self, Self::Error> {
        match value.as_str() {
            "wanttowatch" => Ok(StatusMovie::WantToWatch),
            "watched" => Ok(StatusMovie::Watched),
            _ => Err(()),
        }
    }
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Movie {
    pub id: u64,
    pub user_id: u64,
    pub title: String,
    pub description: String,
    pub status: StatusMovie,
    pub rating: f32,
    pub review: String,
    pub created_at: NaiveDateTime,
    pub updated_at: NaiveDateTime,
}
