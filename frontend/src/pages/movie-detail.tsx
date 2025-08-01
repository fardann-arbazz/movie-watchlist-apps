import { useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  ArrowLeft,
  Star,
  Calendar,
  Eye,
  EyeOff,
  PenSquare,
} from "lucide-react";
import { format } from "date-fns";
import { useEffect, useState } from "react";
import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import { useToast } from "@/hooks/use-toast";
import type { Movie } from "@/types/movie";
import { MoviesNotFound } from "@/components/movies-notfound";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { ReviewDialog } from "@/components/movie-details/modal-update";
import { id as ID } from "date-fns/locale";

export default function MoviesDetail() {
  const { id } = useParams();
  const [movies, setMovies] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  // State for review modal
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchMoviesDetails = async () => {
    setLoading(true);
    setError(false);

    try {
      const res = await API.get(`/movies/${id}`, {
        headers: {
          Authorization: `Bearer ${useAuthStore.getState().token}`,
        },
      });

      const movieData = res.data.data[0];
      if (movieData) {
        setMovies(movieData);
        setReviewText(movieData.review || "");
        setRating(movieData.rating || 0);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
      toast({
        title: "Terjadi kesalahan",
        description: "Gagal memuat detail film",
        variant: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (checked: boolean) => {
    try {
      const newStatus = checked ? "watched" : "wanttowatch";
      await API.put(
        `/movies/${id}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().token}`,
          },
        }
      );

      setMovies((prev) => (prev ? { ...prev, status: newStatus } : null));
      toast({
        title: "Status berhasil diubah",
        variant: "success",
      });
    } catch (err) {
      console.log("error", err);

      toast({
        title: "Gagal mengubah status",
        variant: "error",
      });
    }
  };

  const handleSubmitReview = async () => {
    setIsSubmitting(true);
    try {
      await API.put(
        `/movies/${id}/rating-review`,
        { review: reviewText, rating },
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().token}`,
          },
        }
      );

      setMovies((prev) =>
        prev
          ? {
              ...prev,
              review: reviewText,
              rating,
            }
          : null
      );

      toast({
        title: "Review berhasil disimpan",
        variant: "success",
      });
      setIsReviewModalOpen(false);
    } catch (err) {
      toast({
        title: "Gagal menyimpan review",
        variant: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (loading) {
      setShowContent(false);
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 5;
          return next >= 95 ? 95 : next;
        });
      }, 200);

      return () => clearInterval(interval);
    } else {
      setProgress(100);
      const timeout = setTimeout(() => {
        setShowContent(true);
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [loading]);

  useEffect(() => {
    fetchMoviesDetails();
  }, [id]);

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "d MMMM yyyy", { locale: ID });
    } catch {
      return dateString;
    }
  };

  const formattedAddedDate = movies?.created_at
    ? formatDate(movies.created_at)
    : "";
  const formattedUpdatedDate = movies?.updated_at
    ? formatDate(movies.updated_at)
    : "";

  if (!showContent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen sm:min-h-[40vh] w-full px-4">
        <p className="mb-2 text-muted-foreground text-sm">
          Memuat data film...
        </p>
        <Progress
          value={progress}
          className="w-full max-w-md transition-all duration-500"
        />
      </div>
    );
  }

  if (error || !movies) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <MoviesNotFound />
      </div>
    );
  }

  return (
    <div className="container px-4 sm:py-6 py-0">
      <Button
        variant="outline"
        className="mb-6"
        onClick={() => window.history.back()}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Kembali
      </Button>

      <div className="flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-6">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold">{movies.title}</h1>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm sm:text-base">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4 flex-shrink-0" />
                <span>Ditambahkan {formattedAddedDate}</span>
              </div>
              {movies.status === "watched" && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span>Ditonton {formattedUpdatedDate}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <EyeOff
                className={`w-4 h-4 ${
                  movies.status === "wanttowatch"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              />
              <Switch
                checked={movies.status === "watched"}
                onCheckedChange={handleStatusChange}
                className="data-[state=checked]:bg-primary cursor-pointer"
              />
              <Eye
                className={`w-4 h-4 ${
                  movies.status === "watched"
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              />
            </div>

            {movies.status === "watched" && (
              <Button
                onClick={() => setIsReviewModalOpen(true)}
                className="gap-2 hidden sm:flex"
              >
                <PenSquare className="w-4 h-4" />
                {movies.review ? "Edit Review" : "Tambah Review"}
              </Button>
            )}
          </div>
        </div>

        {/* Description Section */}
        {movies.description && (
          <div className="prose max-w-none bg-background rounded-lg p-4 border">
            <h2 className="text-xl font-semibold mb-2">Deskripsi</h2>
            <p className="text-muted-foreground">{movies.description}</p>
          </div>
        )}

        {/* Watched Content */}
        {movies.status === "watched" && (
          <div className="space-y-6 sm:mb-4 mb-20">
            <div className="bg-background rounded-lg p-4 border">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Rating Anda</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsReviewModalOpen(true)}
                  className="sm:hidden"
                >
                  <PenSquare className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>

              {rating > 0 ? (
                <div className="flex items-center sm:gap-4 gap-3">
                  <div className="flex">
                    {[...Array(10)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-6 h-6 ${
                          i < rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="sm:text-lg text-sm font-medium bg-primary/10 px-2 sm:px-3 py-1 rounded-full">
                    {rating}/10
                  </span>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-muted-foreground">Belum ada rating</p>
                  <Button size="sm" onClick={() => setIsReviewModalOpen(true)}>
                    <Star className="w-4 h-4 mr-2" />
                    Beri Rating
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-background rounded-lg p-4 border">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Review Anda</h2>
                {movies.review && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsReviewModalOpen(true)}
                    className="sm:hidden"
                  >
                    <PenSquare className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                )}
              </div>

              {movies.review ? (
                <div className="prose max-w-none">
                  <p className="text-muted-foreground">{movies.review}</p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-muted-foreground">Belum ada review</p>
                  <Button
                    onClick={() => setIsReviewModalOpen(true)}
                    className="gap-2"
                  >
                    <PenSquare className="w-4 h-4" />
                    Tulis Review
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        <ReviewDialog
          open={isReviewModalOpen}
          onOpenChange={setIsReviewModalOpen}
          reviewText={reviewText}
          onReviewChange={setReviewText}
          rating={rating}
          onRatingChange={setRating}
          onSubmit={handleSubmitReview}
          isSubmitting={isSubmitting}
          existingReview={!!movies?.review}
        />
      </div>
    </div>
  );
}
