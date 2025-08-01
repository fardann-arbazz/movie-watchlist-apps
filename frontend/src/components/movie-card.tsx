import { motion } from "framer-motion";
import { Star, Clock, PenSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import WatchStatusToggle from "./watch-status";
import { Link } from "react-router-dom";
import { format } from "date-fns";

interface MovieCardProps {
  movie: {
    id: string;
    title: string;
    description: string | null;
    status: "wanttowatch" | "watched";
    rating: number | null;
    review: string | null;
    created_at: string;
    updated_at: string;
  };
  onStatusChange: (id: string, status: "wanttowatch" | "watched") => void;
  onReviewClick: (movie: any) => void;
  variant: "grid" | "list";
}

export default function MovieCard({
  movie,
  onStatusChange,
  onReviewClick,
  variant = "grid",
}: MovieCardProps) {
  const formattedDate = format(new Date(movie.created_at), "MMM d, yyyy");

  if (variant === "list") {
    return (
      <Link to={`/movie/${movie.id}`} className="block">
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="border rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="p-5 flex flex-col sm:flex-row gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold truncate">
                    {movie.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span>Added {formattedDate}</span>
                    {movie.status === "watched" && movie.rating && (
                      <>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          {movie.rating}/10
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <WatchStatusToggle
                  status={movie.status === "watched" ? "watched" : "unwatched"}
                  onChange={(status) =>
                    onStatusChange(
                      movie.id,
                      status === "watched" ? "wacthed" : "wanttowatch"
                    )
                  }
                />
              </div>

              {movie.description && (
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {movie.description}
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {movie.status === "watched" ? (
                  movie.review ? (
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      <PenSquare className="w-3.5 h-3.5" />
                      Reviewed
                    </Badge>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        onReviewClick(movie);
                      }}
                      className="h-8 gap-1"
                    >
                      <PenSquare className="w-3.5 h-3.5" />
                      Add Review
                    </Button>
                  )
                ) : (
                  <Badge variant="outline" className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Want to Watch
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    );
  }

  // Default grid view
  return (
    <Link to={`/movie/${movie.id}`} className="block">
      <motion.div
        whileHover={{ y: -4 }}
        className="border rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow h-full flex flex-col"
      >
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex justify-between items-start gap-2">
            <div className="min-w-0">
              <h3 className="font-medium truncate">{movie.title}</h3>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <span>Added {formattedDate}</span>
                {movie.status === "watched" && movie.rating && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      {movie.rating}
                    </span>
                  </>
                )}
              </div>
            </div>
            <WatchStatusToggle
              status={movie.status === "watched" ? "watched" : "unwatched"}
              onChange={(status) =>
                onStatusChange(
                  movie.id,
                  status === "watched" ? "wacthed" : "wanttowatch"
                )
              }
            />
          </div>

          {movie.description && (
            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
              {movie.description}
            </p>
          )}
        </div>

        <div className="p-4 border-t">
          {movie.status === "watched" ? (
            movie.review ? (
              <Badge
                variant="secondary"
                className="w-full justify-center gap-1"
              >
                <PenSquare className="w-3.5 h-3.5" />
                Reviewed
              </Badge>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  onReviewClick(movie);
                }}
                className="w-full gap-1"
              >
                <PenSquare className="w-3.5 h-3.5" />
                Add Review
              </Button>
            )
          ) : (
            <Badge variant="outline" className="w-full justify-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Want to Watch
            </Badge>
          )}
        </div>
      </motion.div>
    </Link>
  );
}
