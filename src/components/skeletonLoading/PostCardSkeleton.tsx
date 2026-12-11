import Skeleton from "react-loading-skeleton";

interface PostCardSkeletonProps {
  count?: number;
}

function SinglePostCardSkeleton() {
  return (
    <article
      aria-hidden="true"
      className="w-full overflow-hidden rounded-xl border border-[#E5EAF2] bg-white"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 p-3.5 pb-2.5 sm:p-5 sm:pb-3">
        <div className="flex items-center gap-3">
          <Skeleton circle width={44} height={44} />
          <div>
            <Skeleton width={130} height={14} borderRadius={999} />
            <div className="mt-1">
              <Skeleton width={170} height={10} borderRadius={999} />
            </div>
          </div>
        </div>
        <Skeleton width={32} height={32} borderRadius={12} />
      </div>

      {/* Body lines */}
      <div className="space-y-1.5 px-3.5 pb-3 sm:px-5">
        <Skeleton height={12} borderRadius={999} />
        <Skeleton width="85%" height={12} borderRadius={999} />
        <Skeleton width="65%" height={12} borderRadius={999} />
      </div>

      {/* Image placeholder */}
      <div className="px-3.5 pb-3 sm:px-5">
        <Skeleton className="h-48 w-full sm:h-64 md:h-72" borderRadius={12} />
      </div>

      {/* Engagement counts */}
      <div className="flex items-center justify-between border-t border-slate-100 px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center gap-1.5">
          <Skeleton circle width={20} height={20} />
          <Skeleton width={32} height={10} borderRadius={999} />
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <Skeleton width={64} height={10} borderRadius={999} />
          <Skeleton width={56} height={10} borderRadius={999} />
        </div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-4 gap-1.5 border-t border-slate-100 px-2 py-2 sm:px-3">
        <Skeleton height={34} borderRadius={12} />
        <Skeleton height={34} borderRadius={12} />
        <Skeleton height={34} borderRadius={12} />
        <Skeleton height={34} borderRadius={12} />
      </div>

      {/* Top comment preview */}
      <div className="border-t border-slate-100 bg-slate-50/70 px-3.5 py-3 sm:px-5">
        <div className="flex items-start gap-2.5">
          <Skeleton circle width={32} height={32} />
          <div className="flex-1 rounded-2xl bg-white px-3.5 py-2.5 ring-1 ring-slate-200/70">
            <div className="flex items-center justify-between gap-2">
              <Skeleton width={110} height={10} borderRadius={999} />
              <Skeleton width={56} height={10} borderRadius={999} />
            </div>
            <div className="mt-1.5">
              <Skeleton width="80%" height={10} borderRadius={999} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PostCardSkeleton({
  count = 1,
}: PostCardSkeletonProps) {
  if (count <= 1) return <SinglePostCardSkeleton />;

  return (
    <div className="space-y-4 sm:space-y-5">
      {Array.from({ length: count }).map((_, idx) => (
        <SinglePostCardSkeleton key={idx} />
      ))}
    </div>
  );
}
