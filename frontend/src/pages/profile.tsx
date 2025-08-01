import { useEffect, useState } from "react";
import ProfileHeader from "@/components/profile/header";
import ProfileActions from "@/components/profile/actions";
import ProfileContent from "@/components/profile/content";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);
  const [currentTab, setCurrentTab] = useState("profile");

  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!user) {
      toast({
        title: "Anda belum login",
        description: "Silahkan login terlebih dahulu",
        variant: "error",
      });

      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-8">
      <ProfileHeader editMode={editMode} onCancel={() => setEditMode(false)} />

      <div className="flex items-center justify-center gap-3">
        <ProfileActions
          editMode={editMode}
          currentTab={currentTab}
          onTabChange={setCurrentTab}
          onEditToggle={() => setEditMode(!editMode)}
        />
      </div>

      {!editMode && <ProfileContent user={user} currentTab={currentTab} />}
    </div>
  );
}
