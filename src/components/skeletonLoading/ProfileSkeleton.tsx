import Skeleton from "react-loading-skeleton";
import PostCardSkeleton from "./PostCardSkeleton";

export default function ProfileSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7"
    >
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Profile Header Card Skeleton */}
        <div className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white">
          {/* Cover */}
          <Skeleton className="h-36 w-full sm:h-48" borderRadius={0} />

          {/* Avatar + Name + Actions */}
          <div className="px-4 pb-5 sm:px-6">
            <div className="-mt-12 mb-3 flex items-end justify-between gap-3 sm:-mt-14">
              <div className="rounded-full bg-white p-1 shadow-sm">
                <Skeleton circle width={88} height={88} />
              </div>
              <div className="flex gap-2 pb-1">
                <Skeleton width={90} height={34} borderRadius={12} />
              </div>
            </div>

            <div className="space-y-1.5">
              <Skeleton width={160} height={20} borderRadius={999} />
              <Skeleton width={110} height={13} borderRadius={999} />
            </div>

            {/* Info Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              <Skeleton width={140} height={28} borderRadius={999} />
              <Skeleton width={120} height={28} borderRadius={999} />
              <Skeleton width={90} height={28} borderRadius={999} />
              <Skeleton width={130} height={28} borderRadius={999} />
            </div>

            {/* Stats Grid */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-4">
              {[...Array(4)].map((_, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-50 p-3 text-center"
                >
                  <Skeleton width={36} height={18} borderRadius={999} />
                  <div className="mt-1">
                    <Skeleton width={60} height={11} borderRadius={999} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Posts Section Header Skeleton */}
        <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs sm:px-5">
          <Skeleton width={110} height={16} borderRadius={999} />
          <Skeleton width={64} height={22} borderRadius={999} />
        </div>

        {/* Post Card Skeletons */}
        <PostCardSkeleton count={2} />
      </div>
    </section>
  );
}
