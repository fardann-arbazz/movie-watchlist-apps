import { ArrowLeft, Film, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MoviesNotFound = () => {
  return (
    <div className="container max-w-md py-12">
      <div className="flex flex-col items-center text-center p-8 rounded-xl ">
        <div className="relative mb-6">
          <Film className="w-16 h-16 text-primary" strokeWidth={1.5} />
          <Search className="absolute -right-2 -bottom-2 w-8 h-8 text-muted-foreground bg-background rounded-full p-1.5 border" />
        </div>

        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Film tidak ditemukan
        </h1>
        <p className="text-muted-foreground mb-6">
          Kami tidak menemukan film yang cocok dengan pencarian Anda.
        </p>

        <div className="border-t border-muted w-full">
          <Button
            variant="ghost"
            className="gap-2"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="w-4 h-4" />
            Return to previous page
          </Button>
        </div>
      </div>
    </div>
  );
};
