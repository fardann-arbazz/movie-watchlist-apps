import { Card, CardContent, CardHeader } from "@/components/ui/card";

import { UserIcon, MailIcon } from "lucide-react";
import { ContentPassword } from "./content-password";
import type { User } from "@/types/users";

interface ProfileContentProps {
  currentTab: string;

  user: User | null;
}

export default function ProfileContent({
  currentTab,
  user,
}: ProfileContentProps) {
  return (
    <Card className="gap-0">
      <CardHeader className="pb-0">
        <h2 className="text-xl font-semibold">
          {currentTab === "profile" ? "Profile Information" : "Change Password"}
        </h2>
      </CardHeader>
      <CardContent className="pt-2">
        {currentTab === "profile" ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <UserIcon className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p>{user?.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <MailIcon className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p>{user?.email}</p>
              </div>
            </div>
          </div>
        ) : (
          <ContentPassword />
        )}
      </CardContent>
    </Card>
  );
}
