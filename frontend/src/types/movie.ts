export interface Movie {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: "wanttowatch" | "watched";
  rating: number | null;
  review: string | null;
  created_at: string;
  updated_at: string;
}

export const MovieStatus = {
  WantToWatch: "WantToWatch",
  Watched: "Watched",
} as const;

export interface MovieResponse {
  data: Movie[];
  pagination: {
    current_page: number;
    total_pages: number;
    limit: number;
    total: number;
  };
}
