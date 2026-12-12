import Skeleton from "react-loading-skeleton";

interface NotificationSkeletonProps {
  count?: number;
}

export default function NotificationSkeleton({
  count = 5,
}: NotificationSkeletonProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex gap-3 border-b border-[#E5EAF2] px-4 py-4 last:border-b-0 sm:gap-4 sm:px-5"
        >
          <Skeleton circle width={44} height={44} />
          <div className="flex-1 space-y-2 pt-1">
            <Skeleton width="72%" height={13} borderRadius={999} />
            <Skeleton width={90} height={10} borderRadius={999} />
            <Skeleton width={110} height={28} borderRadius={8} />
          </div>
        </div>
      ))}
    </div>
  );
}
