import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface WatchlistSortProps {
  sortBy: "added" | "title" | "rating";
  setSortBy: (value: "added" | "title" | "rating") => void;
}

export default function WatchlistSort({
  sortBy,
  setSortBy,
}: WatchlistSortProps) {
  return (
    <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="added">Recently Added</SelectItem>
        <SelectItem value="title">Title (A-Z)</SelectItem>
        <SelectItem value="rating">Rating (Highest)</SelectItem>
      </SelectContent>
    </Select>
  );
}
