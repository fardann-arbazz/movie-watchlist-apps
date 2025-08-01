import API from "@/lib/axios";
import { useAuthStore } from "@/stores/auth-store";
import { useEffect } from "react";

export const useAuth = () => {
  const { token, user, login, logout } = useAuthStore();

  useEffect(() => {
    const fetchMe = async () => {
      if (!token) return;

      try {
        const res = await API.get("/get/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        login({
          user: res.data.data,
          token,
        });
      } catch (error) {
        logout();
      }
    };

    fetchMe();
  }, [token]);

  return { user, token, login, logout };
};
