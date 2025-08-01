import { useAuthStore } from "@/stores/auth-store";
import type React from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RouteProtected = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default RouteProtected;
