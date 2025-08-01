import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../components/ui/card";
import { Eye, EyeOff, Film, Star, TrendingUp } from "lucide-react";
import { Button } from "../components/ui/button";
import { useEffect, useState } from "react";
import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [countMovie, SetCountMovie] = useState(0);
  const [watchedCount, SetWatchedCount] = useState(0);
  const [wantToWatchCount, setWantToWatchedCount] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const [percentWatched, setPercentWatched] = useState(0);
  const { toast } = useToast();

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${useAuthStore.getState().token}`,
        },
      });

      console.log("res data", res);

      const { data } = res.data;

      SetCountMovie(data.total_movies);
      SetWatchedCount(data.total_movies_watched);
      setWantToWatchedCount(data.total_movies_want_to_watch);
      setAverageRating(data.average_rating);
      setPercentWatched(data.percent_watched);
    } catch (error) {
      toast({
        title: "Gagal memuat data dashboard",
        variant: "error",
      });
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="container mb-20 sm:mb-0">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Button variant="outline">
          <TrendingUp className="w-4 h-4 mr-2" />
          View Insights
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="hover:shadow-md transition-shadow gap-0 pt-5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Movies</CardTitle>
            <Film className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{countMovie}</div>
            <p className="text-xs text-muted-foreground mt-1">
              in your collection
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow gap-0 pt-5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Watched</CardTitle>
            <Eye className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{watchedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((watchedCount / countMovie) * 100)}% completed
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow gap-0 pt-5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Want to Watch</CardTitle>
            <EyeOff className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{wantToWatchCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              in your watchlist
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow gap-0 pt-5">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Average Rating
            </CardTitle>
            <Star className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{averageRating}</div>
            <p className="text-xs text-muted-foreground mt-1">
              existing film ratings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div>
        {/* Watch Progress */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Watch Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-primary/10 to-purple-100 dark:from-primary/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">{percentWatched}%</div>
                <p className="text-muted-foreground">of your list watched</p>
              </div>
            </div>
            <div className="flex justify-between mt-4 text-sm">
              <span className="text-muted-foreground">
                {wantToWatchCount} to watch
              </span>
              <span className="text-primary font-medium">
                {watchedCount} watched
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
