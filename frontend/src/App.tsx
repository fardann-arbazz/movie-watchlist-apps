import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import { AddMovieDialog } from "./components/add-movie";
import LoginPage from "./pages/auth/login";
import RegisterPage from "./pages/auth/register";
import Dashboard from "./pages/dashboard";
import Watchlist from "./pages/watch-list";
import Watched from "./pages/watched";
import MovieDetail from "./pages/movie-detail";
import Navbar from "./components/navbar";
import { Toaster } from "./components/ui/sonner";
import ProfilePage from "./pages/profile";
import RouteProtected from "./middleware/route-protected";
import { NotFoundPage } from "./components/notfound-page";

export default function App() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          {/* Routes without navbar */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Routes with navbar */}
          <Route
            path="*"
            element={
              <>
                <Navbar onAddMovie={() => setIsDialogOpen(true)} />
                <main className="container py-6 px-4 sm:px-6">
                  <Routes>
                    <Route
                      path="/dashboard"
                      element={
                        <RouteProtected>
                          <Dashboard />
                        </RouteProtected>
                      }
                    />
                    <Route
                      path="/watchlist"
                      element={
                        <RouteProtected>
                          <Watchlist />
                        </RouteProtected>
                      }
                    />
                    <Route
                      path="/watched"
                      element={
                        <RouteProtected>
                          <Watched />
                        </RouteProtected>
                      }
                    />
                    <Route
                      path="/movie/:id"
                      element={
                        <RouteProtected>
                          <MovieDetail />
                        </RouteProtected>
                      }
                    />
                    <Route
                      path="/profile"
                      element={
                        <RouteProtected>
                          <ProfilePage />
                        </RouteProtected>
                      }
                    />
                    <Route path="/*" element={<NotFoundPage />} />
                  </Routes>
                </main>
              </>
            }
          />
        </Routes>

        <AddMovieDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
      </div>

      {/* Toast components shadcn UI */}
      <Toaster />
    </Router>
  );
}
