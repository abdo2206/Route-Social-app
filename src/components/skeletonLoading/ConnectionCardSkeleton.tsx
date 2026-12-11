import Skeleton from "react-loading-skeleton";

export default function ConnectionCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-3 rounded-xl border border-[#E5EAF2] bg-white p-3 sm:p-4"
    >
      <Skeleton circle width={44} height={44} />
      <div className="min-w-0 flex-1">
        <Skeleton width={128} height={14} borderRadius={999} />
        <div className="mt-1">
          <Skeleton width={190} height={11} borderRadius={999} />
        </div>
      </div>
      <Skeleton width={16} height={16} borderRadius={4} />
    </div>
  );
}