import { useState } from "react";
import { LuUserPlus } from "react-icons/lu";
import { Link } from "react-router-dom";
import { useToggleFollowUser } from "../../hooks/useProfile";
import type { Suggestion } from "../../types/FollowSuggestion";
import Avatar from "../shared/Avatar";

interface SuggestionCardProps {
  suggestion: Suggestion;
}

export default function SuggestionCard({
  suggestion,
}: SuggestionCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const { mutate: toggleFollow, isPending } = useToggleFollowUser();

  const handleToggleFollow = () => {
    toggleFollow(suggestion._id, {
      onSuccess: () => setIsFollowing((current) => !current),
    });
  };

  return (
    <article className="flex items-center gap-3 rounded-xl border border-[#E5EAF2] bg-white p-3 sm:p-4">
      <Link
        to={`/userProfile/${suggestion._id}`}
        aria-label={`View ${suggestion.name}'s profile`}
        className="shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-[#032881]/40"
      >
        <Avatar
          src={suggestion.photo}
          name={suggestion.name}
          sizeClass="h-12 w-12"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <Link
          to={`/userProfile/${suggestion._id}`}
          className="block truncate text-sm font-semibold text-slate-900 hover:text-[#032881]"
        >
          {suggestion.name}
        </Link>
        <p className="truncate text-xs text-slate-500">
          @{suggestion.username}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {suggestion.mutualFollowersCount > 0
            ? `${suggestion.mutualFollowersCount} mutual ${
                suggestion.mutualFollowersCount === 1
                  ? "follower"
                  : "followers"
              }`
            : `${suggestion.followersCount} followers`}
        </p>
      </div>

      <button
        type="button"
        onClick={handleToggleFollow}
        disabled={isPending}
        aria-label={`${isFollowing ? "Unfollow" : "Follow"} ${suggestion.name}`}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
          isFollowing
            ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            : "bg-[#032881] text-white hover:bg-[#062F96]"
        }`}
      >
        <LuUserPlus className="h-3.5 w-3.5" />
        {isPending ? "Please wait" : isFollowing ? "Following" : "Follow"}
      </button>
    </article>
  );
}
