use crate::models::movie::{Movie, StatusMovie};
use mysql_async::Pool;
use mysql_async::prelude::*;

pub async fn seed_movies(pool: &Pool) -> Result<(), Box<dyn std::error::Error>> {
    let mut conn = pool.get_conn().await?;

    let now = chrono::Utc::now().naive_utc();

    let movies = vec![
        Movie {
            id: 69,
            user_id: 1,
            title: "Fight Club".to_string(),
            description: "An insomniac office worker forms an underground fight club that evolves into something much bigger.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.8,
            review: "Mind-blowing twist and social commentary.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 70,
            user_id: 1,
            title: "Forrest Gump".to_string(),
            description: "The life story of a man with low IQ who witnesses and unwittingly influences several defining historical events.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.8,
            review: "Heartwarming and historically fascinating.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 71,
            user_id: 1,
            title: "The Matrix".to_string(),
            description: "A computer hacker learns about the true nature of reality.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.7,
            review: "Revolutionary visual effects and philosophy.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 72,
            user_id: 1,
            title: "Goodfellas".to_string(),
            description: "The story of Henry Hill and his life in the mob.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.7,
            review: "Gritty and authentic mob portrayal.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 73,
            user_id: 1,
            title: "The Silence of the Lambs".to_string(),
            description: "A young FBI cadet must confide in an incarcerated killer to catch another serial killer.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "Hopkins' Hannibal Lecter is terrifyingly perfect.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 74,
            user_id: 1,
            title: "Seven Samurai".to_string(),
            description: "Farmers hire samurai to protect their village from bandits.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "The blueprint for all action movies.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 75,
            user_id: 1,
            title: "City of God".to_string(),
            description: "Two boys growing up in a violent neighborhood take different paths.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "Raw and powerful storytelling.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 76,
            user_id: 1,
            title: "Life Is Beautiful".to_string(),
            description: "A Jewish man uses humor to protect his son from the horrors of a concentration camp.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "Heartbreaking yet uplifting.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 77,
            user_id: 1,
            title: "The Green Mile".to_string(),
            description: "The lives of guards on Death Row are affected by one of their charges.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "Emotional rollercoaster with superb acting.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 78,
            user_id: 1,
            title: "Star Wars: Episode V - The Empire Strikes Back".to_string(),
            description: "The Rebels scatter after the Empire discovers their base on Hoth.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.7,
            review: "The best Star Wars film with iconic moments.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 79,
            user_id: 1,
            title: "Terminator 2: Judgment Day".to_string(),
            description: "A cyborg protects a young boy from a more advanced cyborg.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.6,
            review: "Revolutionary effects and action sequences.".to_string(),
            created_at: now,
            updated_at: now,
        },
        Movie {
            id: 80,
            user_id: 1,
            title: "Back to the Future".to_string(),
            description: "A teenager is accidentally sent 30 years into the past.".to_string(),
            status: StatusMovie::Watched,
            rating: 8.5,
            review: "Perfect blend of sci-fi, comedy and adventure.".to_string(),
            created_at: now,
            updated_at: now,
        },
    ];

    for movie in movies {
        conn.exec_drop(
            r#"
            INSERT INTO movies (id, user_id, title, description, status, rating, review, created_at, updated_at)
            VALUES (:id, :user_id, :title, :description, :status, :rating, :review, :created_at, :updated_at)
            "#,
            mysql_async::params! {
                "id" => movie.id,
                "user_id" => movie.user_id,
                "title" => movie.title,
                "description" => movie.description,
                "status" => format!("{:?}", movie.status),
                "rating" => movie.rating,
                "review" => movie.review,
                "created_at" => movie.created_at,
                "updated_at" => movie.updated_at,
            }
        ).await?;
    }

    println!("Seeded watched movies successfully");
    Ok(())
}
