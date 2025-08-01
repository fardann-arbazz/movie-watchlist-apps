import { LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WatchlistViewToggleProps {
  viewMode: "grid" | "list";
  setViewMode: (value: "grid" | "list") => void;
}

export default function WatchlistViewToggle({
  viewMode,
  setViewMode,
}: WatchlistViewToggleProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
    >
      {viewMode === "grid" ? (
        <>
          <List className="w-4 h-4 mr-2" />
          List View
        </>
      ) : (
        <>
          <LayoutGrid className="w-4 h-4 mr-2" />
          Grid View
        </>
      )}
    </Button>
  );
}
