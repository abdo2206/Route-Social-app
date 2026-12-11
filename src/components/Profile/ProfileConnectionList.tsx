import { useEffect, useRef, useState } from "react";
import { LuArrowLeft } from "react-icons/lu";
import { Link } from "react-router-dom";
import type { Follow } from "../../types/usersProfile";
import Avatar from "../shared/Avatar";
import { EmptyState } from "../shared/StateCard";
import ConnectionCardSkeleton from "../skeletonLoading/ConnectionCardSkeleton";

const PAGE_SIZE = 25;

interface ProfileConnectionListProps {
  users: Follow[];
  relationship: "followers" | "following";
  isLoading?: boolean;
}

export default function ProfileConnectionList({
  users,
  relationship,
  isLoading = false,
}: ProfileConnectionListProps) {
  const [pagination, setPagination] = useState(() => ({ users, count: PAGE_SIZE }));
  const visibleCount = pagination.users === users ? pagination.count : PAGE_SIZE;
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasMore = visibleCount < users.length;

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPagination((current) => {
            const count = current.users === users ? current.count : PAGE_SIZE;
            return {
              users,
              count: Math.min(count + PAGE_SIZE, users.length),
            };
          });
        }
      },
      { rootMargin: "160px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoading, users]);

  if (isLoading) {
    return (
      <div
        className="space-y-3"
        aria-busy="true"
        aria-label={`Loading ${relationship}`}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <ConnectionCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <EmptyState
        title={`No ${relationship} yet`}
        description={`When this user has ${relationship}, they will appear here.`}
      />
    );
  }

  return (
    <div className="space-y-3">
      {users.slice(0, visibleCount).map((user) => (
        <Link
          key={user._id}
          to={`/userProfile/${user._id}`}
          className="flex items-center gap-3 rounded-xl border border-[#E5EAF2] bg-white p-3 transition-colors hover:bg-slate-50 sm:p-4"
        >
          <Avatar
            src={user.photo}
            name={user.name}
            sizeClass="h-11 w-11"
          />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-900">
              {user.name}
            </span>
            <span className="mt-1 block text-xs text-slate-500">
              {/* {user.followersCount} followers · {user.followingCount} following */}
            </span>
          </span>
          <LuArrowLeft
            aria-hidden="true"
            className="h-4 w-4 rotate-180 text-slate-400"
          />
        </Link>
      ))}
      {hasMore && <div ref={sentinelRef} aria-hidden="true" className="h-1" />}
    </div>
  );
}
