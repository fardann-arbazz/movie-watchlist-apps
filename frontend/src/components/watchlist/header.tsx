import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import WatchlistSearch from "@/components/watchlist/search";
import WatchlistViewToggle from "@/components/watchlist/view-toggle";

interface WatchlistHeaderProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  viewMode: "grid" | "list";
  setViewMode: (value: "grid" | "list") => void;
  hasFilters: boolean;
  clearFilters: () => void;
}

export default function WatchlistHeader({
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode,
  hasFilters,
  clearFilters,
}: WatchlistHeaderProps) {
  return (
    <div className="flex flex-col gap-6 mb-8 bg-background z-10 pb-4 border-b">
      <div className="flex justify-between items-center">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-3xl font-bold"
        >
          My Watchlist
        </motion.h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <WatchlistSearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* <WatchlistSort sortBy={sortBy} setSortBy={setSortBy} /> */}
          <WatchlistViewToggle viewMode={viewMode} setViewMode={setViewMode} />
        </div>
      </div>

      {hasFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-wrap gap-2 items-center"
        >
          <span className="text-sm text-muted-foreground">Filters:</span>
          {searchQuery && (
            <Badge variant="outline" className="flex items-center gap-1 pr-1.5">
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
  );
}
