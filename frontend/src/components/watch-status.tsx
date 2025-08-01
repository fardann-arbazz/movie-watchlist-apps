import { Toggle } from "./ui/toggle";
import { Eye, EyeOff } from "lucide-react";

interface WatchStatusToggleProps {
  status: "watched" | "unwatched";
  onChange: (status: "watched" | "unwatched") => void;
}

export default function WatchStatusToggle({
  status,
  onChange,
}: WatchStatusToggleProps) {
  return (
    <Toggle
      pressed={status === "watched"}
      onPressedChange={(pressed: any) =>
        onChange(pressed ? "watched" : "unwatched")
      }
      aria-label="Toggle watch status"
      className="p-2 h-auto"
    >
      {status === "watched" ? (
        <Eye className="w-5 h-5" />
      ) : (
        <EyeOff className="w-5 h-5" />
      )}
    </Toggle>
  );
}
