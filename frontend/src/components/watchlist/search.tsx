import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface WatchlistSearchProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
}

export default function WatchlistSearch({
  searchQuery,
  setSearchQuery,
}: WatchlistSearchProps) {
  return (
    <div className="w-full sm:flex-1 max-w-2xl">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Cari film berdasarkan judul atau deskripsi..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
    </div>
  );
}
