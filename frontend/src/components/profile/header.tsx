import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserIcon, MailIcon, EditIcon } from "lucide-react";
import { ContentUsersUpdate } from "./content-users-update";
import { useAuth } from "@/hooks/use-auth";

interface ProfileHeaderProps {
  editMode: boolean;
  onCancel: () => void;
}

export default function ProfileHeader({
  editMode,
  onCancel,
}: ProfileHeaderProps) {
  const { user } = useAuth();

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative mb-2">
        <Avatar className="w-24 h-24 border-4 border-primary/10">
          <AvatarImage src="/profile-avatar.jpg" />
          <AvatarFallback>
            <UserIcon className="w-12 h-12" />
          </AvatarFallback>
        </Avatar>
        {editMode && (
          <button className="absolute bottom-0 right-0 bg-primary rounded-full p-2 text-white shadow-lg hover:bg-primary/90 transition-all">
            <EditIcon className="w-4 h-4" />
          </button>
        )}
      </div>

      {!editMode ? (
        <>
          <h1 className="text-2xl font-bold">{user?.username}</h1>
          <p className="text-muted-foreground flex items-center gap-1">
            <MailIcon className="w-4 h-4" />
            {user?.email}
          </p>
        </>
      ) : (
        <ContentUsersUpdate user={user} onCancel={onCancel} />
      )}
    </div>
  );
}
