use chrono::NaiveDateTime;
use mysql_async::Row;

#[derive(Debug)]
pub struct UserRow {
    pub id: u64,
    pub username: String,
    pub email: String,
    pub password: String,
    pub created_at: NaiveDateTime,
    pub updated_at: NaiveDateTime,
}

pub fn row_to_user(row: Row) -> UserRow {
    UserRow {
        id: row.get("id").unwrap(),
        username: row.get("username").unwrap(),
        email: row.get("email").unwrap(),
        password: row.get("password").unwrap(),
        created_at: row.get::<NaiveDateTime, _>("created_at").unwrap(),
        updated_at: row.get::<NaiveDateTime, _>("updated_at").unwrap(),
    }
}
