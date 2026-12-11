import { LuGlobe, LuLock, LuUsers } from "react-icons/lu";

interface PrivacyBadgeProps {
  privacy?: string;
  showLabel?: boolean;
}

export default function PrivacyBadge({
  privacy,
  showLabel = false,
}: PrivacyBadgeProps) {
  const normalized = privacy?.toLowerCase();

  if (normalized === "only_me" || normalized === "private") {
    return (
      <span
        title="Private"
        className="inline-flex items-center gap-1 text-slate-400"
      >
        <LuLock className="h-3.5 w-3.5" />
        {showLabel && <span className="hidden sm:inline">Private</span>}
      </span>
    );
  }

  if (normalized === "friends" || normalized === "following") {
    return (
      <span
        title="Friends"
        className="inline-flex items-center gap-1 text-slate-400"
      >
        <LuUsers className="h-3.5 w-3.5" />
        {showLabel && <span className="hidden sm:inline">Friends</span>}
      </span>
    );
  }

  return (
    <span
      title="Public"
      className="inline-flex items-center gap-1 text-slate-400"
    >
      <LuGlobe className="h-3.5 w-3.5" />
      {showLabel && <span className="hidden sm:inline">Public</span>}
    </span>
  );
}
