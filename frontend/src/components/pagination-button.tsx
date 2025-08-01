import { Button } from "@/components/ui/button";

interface PaginationButtonProps {
  page: number | string;
  active?: boolean;
  onClick?: (page: number) => void;
}

export const PaginationButton = ({
  page,
  active = false,
  onClick,
}: PaginationButtonProps) => {
  const handleClick = () => {
    if (typeof page === "number" && onClick) {
      onClick(page);
    }
  };

  return (
    <Button
      variant={active ? "default" : "outline"}
      size="sm"
      className={`w-10 h-10 p-0 rounded-full flex items-center justify-center ${
        typeof page === "string" ? "cursor-default" : ""
      }`}
      onClick={handleClick}
      disabled={typeof page === "string" || active}
      aria-current={active ? "page" : undefined}
    >
      {page}
    </Button>
  );
};
