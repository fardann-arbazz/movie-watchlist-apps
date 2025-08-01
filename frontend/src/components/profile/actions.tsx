import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";
import { UserIcon, KeyIcon, EditIcon, LogOutIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProfileActionsProps {
  editMode: boolean;
  currentTab: string;
  onTabChange: (tab: string) => void;
  onEditToggle: () => void;
}

export default function ProfileActions({
  editMode,
  currentTab,
  onTabChange,
  onEditToggle,
}: ProfileActionsProps) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex justify-center gap-4">
      {!editMode ? (
        <>
          <Button
            variant="outline"
            onClick={() => onTabChange("profile")}
            className={`gap-2 ${currentTab === "profile" ? "bg-accent" : ""}`}
          >
            <UserIcon className="w-4 h-4" />
            Profile
          </Button>
          <Button
            variant="outline"
            onClick={() => onTabChange("password")}
            className={`gap-2 ${currentTab === "password" ? "bg-accent" : ""}`}
          >
            <KeyIcon className="w-4 h-4" />
            Password
          </Button>
          <Button onClick={onEditToggle} className="gap-2">
            <EditIcon className="w-4 h-4" />
            Edit Profile
          </Button>

          <Button
            onClick={handleLogout}
            className="gap-2 text-white bg-red-500 hover:bg-red-600 transition-all "
          >
            <LogOutIcon className="w-4 h-4" />
            Sign Out
          </Button>
        </>
      ) : null}
    </div>
  );
}
