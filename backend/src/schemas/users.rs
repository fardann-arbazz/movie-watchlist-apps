use serde::{Deserialize, Serialize};
use validator::Validate;

#[derive(Debug, Serialize, Deserialize, Validate)]
pub struct UsersPayload {
    #[validate(length(min = 3, max = 50, message = "Username harus antara 3-50 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub username: Option<String>,

    #[validate(length(min = 3, max = 50, message = "Email harus antara 3-50 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub email: Option<String>,

    #[validate(length(min = 4, max = 50, message = "Password harus antara 4-50 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub password: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Validate)]
pub struct PasswordPayload {
    #[validate(length(min = 4, max = 50, message = "Password harus antara 4-50 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub password: String,

    #[validate(length(min = 4, max = 50, message = "Password harus antara 4-50 karakter"))]
    #[validate(custom = "crate::validations::input_payload::not_blank")]
    pub new_password: String,
}
