import Skeleton from "react-loading-skeleton";

interface CommentSkeletonProps {
  count?: number;
}

export default function CommentSkeleton({ count = 3 }: CommentSkeletonProps) {
  return (
    <div aria-hidden="true" className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="flex items-start gap-2.5">
          <Skeleton circle width={32} height={32} />
          <div className="flex-1 rounded-2xl bg-slate-50 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <Skeleton width={115} height={11} borderRadius={999} />
              <Skeleton width={52} height={10} borderRadius={999} />
            </div>
            <div className="mt-1.5 space-y-1">
              <Skeleton width="85%" height={11} borderRadius={999} />
              <Skeleton width="55%" height={11} borderRadius={999} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
