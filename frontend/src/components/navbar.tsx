import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Film,
  List,
  Plus,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { getAvatarInitials } from "@/hooks/use-avatar";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";

interface NavbarProps {
  onAddMovie: () => void;
}

export default function Navbar({ onAddMovie }: NavbarProps) {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return null;
  }

  const navItems = [
    {
      path: "/dashboard",
      icon: Home,
      label: "Dashboard",
    },
    {
      path: "/watchlist",
      icon: List,
      label: "Watchlist",
    },
    {
      path: "/watched",
      icon: Film,
      label: "Watched",
    },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <header className="hidden md:block border-b">
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/dashboard" className="font-bold text-lg">
            MovieWatch
          </Link>
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.path}
                asChild
                variant="ghost"
                className={cn(location.pathname === item.path && "bg-accent")}
              >
                <Link to={item.path} className="flex items-center gap-2">
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button
              onClick={onAddMovie}
              variant="outline"
              size="sm"
              className="gap-1"
            >
              <Plus className="w-4 h-4" />
              <span>Add Movie</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild className="cursor-pointer">
                <button className="flex items-center gap-2 focus:outline-none">
                  <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white font-medium text-sm">
                    {getAvatarInitials(user?.username)}
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <div className="px-2 py-1.5">
                  <p className="font-medium text-sm">{user?.username}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuItem asChild>
                  <Link
                    to="/profile"
                    className="w-full cursor-pointer flex items-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <hr className="w-full border border-gray-100" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-rose-600 focus:text-rose-600 focus:bg-rose-50 cursor-pointer flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navbar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full",
                "text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          ))}
          <button
            onClick={onAddMovie}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full",
              "text-sm font-medium transition-colors text-primary"
            )}
          >
            <Plus className="w-5 h-5" />
            <span className="text-xs mt-1">Add</span>
          </button>
        </div>
      </nav>
    </>
  );
}
