import { Plus, Clock, Eye, Star, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { useForm } from "react-hook-form";
import { type MovieForm, movieSchema } from "@/schemas/movie-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { useState } from "react";
import API from "@/lib/axios";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/stores/auth-store";

interface AddMovieDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddMovieDialog({ open, onOpenChange }: AddMovieDialogProps) {
  const form = useForm<MovieForm>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      title: "",
      description: "",
      status: "wanttowatch",
      rating: null,
      review: null,
    },
  });

  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const watchStatus = form.watch("status");

  const handleSubmit = async (data: MovieForm) => {
    setIsLoading(true);
    try {
      const res = await API.post(
        "/movies",
        {
          title: data.title,
          description: data.description,
          status: data.status,
          rating: data.rating,
          review: data.review,
        },
        {
          headers: {
            Authorization: `Bearer ${useAuthStore.getState().token}`,
          },
        }
      );

      toast({
        title: "Created movies",
        description: `${res.data.message}`,
        variant: "success",
      });
    } catch (error) {
      toast({
        title: "Created movies failed",
        description: "Gagal membuat film",
        variant: "error",
      });
    } finally {
      setIsLoading(false);
    }

    form.reset(); // reset form
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md sm:px-0max-w-sm max-h-96 overflow-y-auto sm:overflow-y-hidden sm:max-h-full">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add Movie
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4 mt-2"
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Movie title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Brief description or synopsis"
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Status buttons */}
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={
                        field.value === "wanttowatch" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => field.onChange("wanttowatch")}
                      className="gap-2"
                    >
                      <Clock className="w-4 h-4" />
                      Want to Watch
                    </Button>
                    <Button
                      type="button"
                      variant={
                        field.value === "watched" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => field.onChange("watched")}
                      className="gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Watched
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Conditional Rating & Review */}
            {watchStatus === "watched" && (
              <>
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Rating (1-10)</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min={1}
                            max={10}
                            {...field}
                            value={field.value ?? ""}
                            onChange={(e) =>
                              field.onChange(
                                e.target.value ? parseInt(e.target.value) : null
                              )
                            }
                          />
                          {field.value && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              {field.value}/10
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="review"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Review</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Share your thoughts about this movie..."
                          className="min-h-[120px]"
                          {...field}
                          value={field.value ?? ""}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {/* Footer */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onOpenChange(false);
                  form.reset();
                }}
              >
                Cancel
              </Button>
              <Button disabled={isLoading} type="submit">
                {isLoading ? (
                  <Loader2 className="h-8 w-8 animate-spin" />
                ) : (
                  "Add Movie"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
