import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "@/hooks/use-debounce";
import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import { toast } from "sonner";
import WatchlistHeader from "@/components/watchlist/header";
import WatchlistContent from "@/components/watchlist/content";
import WatchlistPagination from "@/components/watchlist/pagination";
import { Loader } from "lucide-react";

export default function Watchlist() {
  const [movies, setMovies] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  // Pagination state
  const currentPage = parseInt(searchParams.get("page") || "1");
  const [pagination, setPagination] = useState({
    current_page: 1,
    per_page: 10,
    total: 0,
    total_pages: 1,
  });

  const debouncedSearch = useDebounce(searchQuery);

  const fetchMovies = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const res = await API.get("/movies/want-to-watch", {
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

      // Update URL tanpa trigger re-render
      const newParams = new URLSearchParams(searchParams);
      newParams.set("page", res.data.pagination.current_page.toString());
      window.history.replaceState(null, "", `?${newParams.toString()}`);
    } catch (err) {
      setError("Failed to load movies");
      toast.error("Failed to load movies");
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, debouncedSearch, searchParams]);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const handlePageChange = (page: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("page", page.toString());
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchQuery("");

    // Reset ke page 1 saat clear filter
    const newParams = new URLSearchParams();
    newParams.set("page", "1");
    setSearchParams(newParams);
  };

  return (
    <div className="container px-4 sm:px-6 pb-12">
      <WatchlistHeader
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
        hasFilters={Boolean(searchQuery)}
        clearFilters={clearFilters}
      />

      {error ? (
        <div className="text-center py-12 text-red-500">
          {error} -{" "}
          <button onClick={fetchMovies} className="text-primary">
            Retry
          </button>
        </div>
      ) : isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <>
          <WatchlistContent
            movies={movies}
            viewMode={viewMode}
            onStatusChange={(id, status) =>
              console.log(`Status changed: ${id}, ${status}`)
            }
            onReviewClick={(movie) => console.log(`Review: ${movie.id}`)}
          />

          {pagination.total_pages > 1 && (
            <WatchlistPagination
              currentPage={currentPage}
              totalPages={pagination.total_pages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
