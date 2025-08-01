import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WatchlistPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function WatchlistPagination({
  currentPage,
  totalPages,
  onPageChange,
}: WatchlistPaginationProps) {
  const getPageNumbers = () => {
    const pages = [];

    // Selalu tampilkan halaman pertama
    pages.push(1);

    // Tampilkan elipsis jika halaman saat ini jauh dari awal
    if (currentPage > 3) {
      pages.push(-1);
    }

    // Tampilkan halaman di sekitar halaman saat ini
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let i = start; i <= end; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }

    // Tampilkan elipsis jika halaman saat ini jauh dari akhir
    if (currentPage < totalPages - 2) {
      pages.push(-1);
    }

    // Selalu tampilkan halaman terakhir jika berbeda dari halaman pertama
    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages.filter(
      (page, index, array) => page !== -1 || array[index - 1] !== -1
    );
  };

  return (
    <div className="sm:mt-8 mt-4 mb-6 sm:mb-0 flex justify-center">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="gap-1 px-3 mr-0 sm:mr-3"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous</span>
        </Button>

        {getPageNumbers().map((page, index) => (
          <Button
            key={index}
            variant={page === currentPage ? "default" : "outline"}
            size="sm"
            className="w-10 h-10 p-0 rounded-full"
            onClick={() => page !== -1 && onPageChange(page)}
            disabled={page === -1 || page === currentPage}
          >
            {page === -1 ? <MoreHorizontal className="h-4 w-4" /> : page}
          </Button>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="gap-1 px-3 sm:ml-3 ml-0"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
