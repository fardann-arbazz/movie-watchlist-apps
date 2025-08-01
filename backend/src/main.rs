use std::env::args;

use axum::{
    Router,
    http::{Method, header},
};
use dotenvy::dotenv;
use tokio::net::TcpListener;
use tower_http::cors::{AllowOrigin, CorsLayer};

use crate::{
    config::database::get_db_pool, seeders::movies::seed_movies,
    utils::handler_404::handler_404_json,
};

mod config;
mod errors;
mod handlers;
mod helpers;
mod middleware;
mod models;
mod routes;
mod schemas;
mod seeders;
mod utils;
mod validations;

#[tokio::main]
async fn main() {
    dotenv().ok();
    let args: Vec<String> = args().collect();

    // db init
    let watchlist_db = get_db_pool().await;

    if args.contains(&"--seed".to_string()) {
        if let Err(e) = seed_movies(&watchlist_db).await {
            eprintln!("Seeder error: {:?}", e)
        }
    }

    let cors = CorsLayer::new()
        .allow_origin(AllowOrigin::exact("http://localhost:5173".parse().unwrap()))
        .allow_methods([Method::GET, Method::POST, Method::PUT, Method::DELETE])
        .allow_headers([header::AUTHORIZATION, header::CONTENT_TYPE])
        .allow_credentials(true);

    let app = Router::new()
        .nest("/api", {
            Router::new()
                .merge(routes::welcome::routes())
                .merge(routes::auth::routes())
                .merge(routes::movies::routes())
                .merge(routes::users::routes())
                .merge(routes::dashboard::routes())
        })
        .with_state(watchlist_db)
        .fallback(handler_404_json)
        .layer(cors);

    println!("Server running on http://localhost:8080");
    let listener = TcpListener::bind("0.0.0.0:8080").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
