import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  maxRating?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export default function RatingStars({
  rating,
  maxRating = 5,
  interactive = false,
  onRatingChange,
}: RatingStarsProps) {
  return (
    <div className="flex items-center">
      {[...Array(maxRating)].map((_, i) => {
        const ratingValue = i + 1;
        return (
          <Star
            key={i}
            className={`w-5 h-5 ${interactive ? "cursor-pointer" : ""} ${
              ratingValue <= rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-muted-foreground"
            }`}
            onClick={() =>
              interactive && onRatingChange && onRatingChange(ratingValue)
            }
            onMouseEnter={() =>
              interactive && onRatingChange && onRatingChange(ratingValue)
            }
          />
        );
      })}
    </div>
  );
}
