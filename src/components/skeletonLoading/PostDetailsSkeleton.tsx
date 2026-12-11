import Skeleton from "react-loading-skeleton";
import CommentSkeleton from "./CommentSkeleton";

export default function PostDetailsSkeleton() {
  return (
    <section
      aria-hidden="true"
      className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7"
    >
      <div className="mx-auto max-w-2xl space-y-4">
        {/* Top Back Bar Skeleton */}
        <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-xs sm:px-5">
          <div className="flex items-center gap-2.5">
            <Skeleton width={32} height={32} borderRadius={12} />
            <Skeleton width={110} height={16} borderRadius={999} />
          </div>
          <Skeleton width={64} height={24} borderRadius={999} />
        </div>

        {/* Main Post Card Skeleton */}
        <article className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 p-4 pb-3 sm:p-5 sm:pb-3.5">
            <div className="flex items-center gap-3">
              <Skeleton circle width={46} height={46} />
              <div>
                <Skeleton width={145} height={14} borderRadius={999} />
                <div className="mt-1.5">
                  <Skeleton width={190} height={10} borderRadius={999} />
                </div>
              </div>
            </div>
            <Skeleton width={32} height={32} borderRadius={12} />
          </div>

          {/* Body Lines */}
          <div className="space-y-2 px-4 pb-4 sm:px-5">
            <Skeleton height={14} borderRadius={999} />
            <Skeleton width="92%" height={14} borderRadius={999} />
            <Skeleton width="72%" height={14} borderRadius={999} />
          </div>

          {/* Image Placeholder */}
          <div className="px-4 pb-4 sm:px-5">
            <Skeleton className="h-60 w-full sm:h-80 md:h-96" borderRadius={12} />
          </div>

          {/* Engagement Counts */}
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <Skeleton circle width={20} height={20} />
              <Skeleton width={48} height={12} borderRadius={999} />
            </div>
            <div className="flex items-center gap-4">
              <Skeleton width={80} height={12} borderRadius={999} />
              <Skeleton width={64} height={12} borderRadius={999} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-4 gap-1.5 border-t border-slate-100 px-2 py-2 sm:px-3">
            <Skeleton height={36} borderRadius={12} />
            <Skeleton height={36} borderRadius={12} />
            <Skeleton height={36} borderRadius={12} />
            <Skeleton height={36} borderRadius={12} />
          </div>
        </article>

        {/* Comments Section Skeleton */}
        <div className="rounded-xl border border-[#E5EAF2] bg-white p-4 sm:p-5">
          <div className="mb-4">
            <Skeleton width={128} height={16} borderRadius={999} />
          </div>

          {/* Comment Composer Skeleton */}
          <div className="mb-5 flex items-center gap-2.5">
            <Skeleton circle width={36} height={36} />
            <div className="flex-1">
              <Skeleton height={40} borderRadius={12} />
            </div>
            <Skeleton width={40} height={40} borderRadius={12} />
          </div>

          {/* Comment Items Skeleton */}
          <CommentSkeleton count={2} />
        </div>
      </div>
    </section>
  );
}
