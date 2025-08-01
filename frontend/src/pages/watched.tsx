import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader, X, Film } from "lucide-react";
import { Button } from "../components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import SearchBar from "@/components/search-bar";
import MovieCard from "@/components/movie-card";
import { Badge } from "../components/ui/badge";
import type { Movie } from "@/types/movie";
import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "@/hooks/use-debounce";
import { useToast } from "@/hooks/use-toast";
import WatchedPagination from "@/components/watched/pagination";

export default function Watched() {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isLoading, setIsLoading] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState<Movie[]>([]);
  const currentPage = parseInt(searchParams.get("page") || "1");
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 10,
    total: 0,
    total_pages: 1,
  });

  const debouncedSearch = useDebounce(searchQuery);
  const { toast } = useToast();

  const fetchMoviesWatched = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await API.get("/movies/watched", {
        params: {
          page: currentPage,
          search: debouncedSearch,
          per_page: 10,
        },
        headers: {
          Authorization: `Bearer ${useAuthStore.getState().token}`,
        },
      });

      setMovies(res.data.data);
      setPagination({
        current_page: res.data.pagination.current_page,
        per_page: res.data.pagination.per_page,
        total: res.data.pagination.total,
        total_pages: res.data.pagination.total_pages,
      });

      const newParams = new URLSearchParams(searchParams);
      newParams.set("page", res.data.pagination.current_page.toString());
      window.history.replaceState(null, "", `?${newParams.toString()}`);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load watched movies",
        variant: "error",
      });
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, debouncedSearch, searchParams]);

  useEffect(() => {
    fetchMoviesWatched();
  }, [fetchMoviesWatched]);

  const handlePageChange = (page: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", page.toString());
    setSearchParams(newParams);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
  };

  const clearFilters = () => {
    setSearchQuery("");
    const newParams = new URLSearchParams();
    newParams.set("page", "1");
    setSearchParams(newParams);
  };

  const handleStatusChange = (
    id: string,
    status: "wanttowatch" | "watched"
  ) => {
    console.log(`Movie ${id} status changed to ${status}`);
  };

  const handleReviewClick = (movie: Movie) => {
    console.log(`Review movie ${movie.id}`);
  };

  const hasFilters = searchQuery.length > 0;

  return (
    <div className="container px-4 sm:px-6">
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold"
          >
            Watched Movies
          </motion.h1>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div className="w-full sm:w-auto sm:flex-1 max-w-2xl">
            <SearchBar
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Cari film yang ditonton...."
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Tabs
              value={viewMode}
              onValueChange={(value) => setViewMode(value as "grid" | "list")}
              className="hidden sm:block"
            >
              <TabsList>
                <TabsTrigger value="grid">Grid</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {hasFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex flex-wrap gap-2 items-center"
          >
            <span className="text-sm text-muted-foreground">Filters:</span>
            {searchQuery && (
              <Badge
                variant="outline"
                className="flex items-center gap-1 pr-1.5"
              >
                {searchQuery}
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            )}
            <Button
              variant="link"
              size="sm"
              onClick={clearFilters}
              className="text-destructive h-6 px-1.5"
            >
              Clear all
            </Button>
          </motion.div>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : movies.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12 rounded-lg border border-dashed"
            >
              <div className="mx-auto max-w-md space-y-4">
                <Film className="w-12 h-12 mx-auto text-muted-foreground" />
                <h3 className="text-xl font-medium">
                  {hasFilters
                    ? "No movies match your filters"
                    : "You haven't watched any movies yet"}
                </h3>
                <p className="text-muted-foreground">
                  {hasFilters
                    ? "Try adjusting your search criteria"
                    : "Mark movies as watched to see them here"}
                </p>
              </div>
            </motion.div>
          ) : viewMode === "grid" ? (
            <motion.div
              key="grid-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
            >
              <AnimatePresence>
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
                      onStatusChange={handleStatusChange}
                      onReviewClick={handleReviewClick}
                      variant="grid"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <AnimatePresence>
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
                      onStatusChange={handleStatusChange}
                      onReviewClick={handleReviewClick}
                      variant="list"
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      {movies.length > 0 && pagination.total_pages > 1 && (
        <div className="mt-8">
          <WatchedPagination
            currentPage={currentPage}
            totalPages={pagination.total_pages}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </div>
  );
}
