import { Star } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

interface ReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reviewText: string;
  onReviewChange: (text: string) => void;
  rating: number;
  onRatingChange: (rating: number) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  existingReview: boolean;
}

export function ReviewDialog({
  open,
  onOpenChange,
  reviewText,
  onReviewChange,
  rating,
  onRatingChange,
  onSubmit,
  isSubmitting,
  existingReview,
}: ReviewDialogProps) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] mx-auto sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader className="px-1">
          <DialogTitle className="text-xl sm:text-2xl">
            {existingReview ? "Edit Review" : "Tambah Review"}
          </DialogTitle>
          <DialogDescription className="text-sm sm:text-base">
            Berikan rating dan review untuk film ini
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4 px-1">
          {/* Rating Section */}
          <div>
            <h3 className="text-base sm:text-lg font-medium mb-2">Rating</h3>
            <div className="flex flex-wrap justify-center sm:justify-start gap-1">
              {[...Array(10)].map((_, i) => {
                const ratingValue = i + 1;
                return (
                  <button
                    key={i}
                    type="button"
                    className="p-0.5 sm:p-1"
                    onClick={() => onRatingChange(ratingValue)}
                    onMouseEnter={() => setHoverRating(ratingValue)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`Rate ${ratingValue} stars`}
                  >
                    <Star
                      className={`w-6 h-6 sm:w-8 sm:h-8 transition-colors ${
                        ratingValue <= (hoverRating || rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2 text-center sm:text-left">
              {rating > 0 ? `Rating Anda: ${rating}/10` : "Pilih rating"}
            </p>
          </div>

          {/* Review Section */}
          <div>
            <h3 className="text-base sm:text-lg font-medium mb-2">Review</h3>
            <Textarea
              value={reviewText}
              onChange={(e) => onReviewChange(e.target.value)}
              placeholder="Bagaimana pendapat Anda tentang film ini?"
              className="min-h-[120px] sm:min-h-[150px] text-sm sm:text-base"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              size="sm"
              className="w-full sm:w-auto"
            >
              Batal
            </Button>
            <Button
              onClick={onSubmit}
              disabled={isSubmitting || rating === 0}
              size="sm"
              className="w-full sm:w-auto"
            >
              {isSubmitting ? "Menyimpan..." : "Simpan Review"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
