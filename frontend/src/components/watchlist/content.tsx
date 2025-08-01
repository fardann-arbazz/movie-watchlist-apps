import { motion } from "framer-motion";
import { Film } from "lucide-react";
import MovieCard from "@/components/movie-card";

interface WatchlistContentProps {
  movies: any[];
  viewMode: "grid" | "list";
  onStatusChange: (id: string, status: "WantToWatch" | "Watched") => void;
  onReviewClick: (movie: any) => void;
}

export default function WatchlistContent({
  movies,
  viewMode,
  onStatusChange,
  onReviewClick,
}: WatchlistContentProps) {
  if (movies.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12 rounded-lg border border-dashed"
      >
        <div className="mx-auto max-w-md space-y-4">
          <Film className="w-12 h-12 mx-auto text-muted-foreground" />
          <h3 className="text-xl font-medium">Tidak ada film yang ditemukan</h3>
          <p className="text-muted-foreground">
            Daftar tontonan Anda kosong atau tidak ada film yang cocok dengan
            filter Anda
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex-1">
      {viewMode === "grid" ? (
        <motion.div
          key="grid-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {movies.map((movie) => (
            <motion.div
              key={movie.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <MovieCard
                movie={movie}
                onStatusChange={onStatusChange}
                onReviewClick={onReviewClick}
                variant="grid"
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          key="list-view"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {movies.map((movie) => (
            <motion.div
              key={movie.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MovieCard
                movie={movie}
                onStatusChange={onStatusChange}
                onReviewClick={onReviewClick}
                variant="list"
              />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
