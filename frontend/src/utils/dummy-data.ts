import type { Movie } from "@/types/movie";

export const dummyMovies: Movie[] = [
  {
    id: "1",
    user_id: "user-1",
    title: "Inception",
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    status: "Watched",
    rating: 9,
    review: "Mind-blowing concept and execution. One of Nolan's best works.",
    created_at: "2023-01-10T00:00:00Z",
    updated_at: "2023-05-15T00:00:00Z",
  },
  {
    id: "2",
    user_id: "user-1",
    title: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    status: "WantToWatch",
    rating: null,
    review: null,
    created_at: "2023-02-20T00:00:00Z",
    updated_at: "2023-02-20T00:00:00Z",
  },
  {
    id: "3",
    user_id: "user-1",
    title: "The Dark Knight",
    description:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    status: "Watched",
    rating: 10,
    review:
      "Heath Ledger's performance as the Joker is legendary. A masterpiece of the superhero genre.",
    created_at: "2023-03-05T00:00:00Z",
    updated_at: "2023-06-10T00:00:00Z",
  },
  {
    id: "4",
    user_id: "user-1",
    title: "Pulp Fiction",
    description:
      "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    status: "WantToWatch",
    rating: null,
    review: null,
    created_at: "2023-04-15T00:00:00Z",
    updated_at: "2023-04-15T00:00:00Z",
  },
  {
    id: "5",
    user_id: "user-1",
    title: "Parasite",
    description:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    status: "Watched",
    rating: 8,
    review:
      "Brilliant social commentary wrapped in a thrilling package. Deserved all its awards.",
    created_at: "2023-05-01T00:00:00Z",
    updated_at: "2023-07-22T00:00:00Z",
  },
];
