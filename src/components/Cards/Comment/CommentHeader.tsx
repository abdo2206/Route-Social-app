import { Link } from "react-router-dom";
import type { TopComment } from "../../../types/PostType";
import { formatFullDate, formatTimeAgo } from "../../../utils/date";

interface CommentHeaderProps {
  comment: TopComment;
  compact: boolean;
}

export default function CommentHeader({
  comment,
  compact,
}: CommentHeaderProps) {
  const creatorUrl = `/userProfile/${comment.commentCreator._id}`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
      <div className="flex min-w-0 items-center gap-1.5">
        {compact ? (
          <>
            <span className="truncate text-xs font-semibold text-slate-900">
              {comment.commentCreator.name}
            </span>
            <span className="truncate text-[11px] text-slate-400">
              @{comment.commentCreator.username}
            </span>
          </>
        ) : (
          <>
            <Link
              to={creatorUrl}
              className="truncate text-xs font-semibold text-slate-900 hover:text-[#032881] hover:underline sm:text-[13px]"
            >
              {comment.commentCreator.name}
            </Link>
            <Link
              to={creatorUrl}
              className="truncate text-[11px] text-slate-400 hover:text-slate-600"
            >
              @{comment.commentCreator.username}
            </Link>
          </>
        )}
      </div>

      <time
        dateTime={comment.createdAt}
        title={formatFullDate(comment.createdAt)}
        className="shrink-0 text-[11px] text-slate-400"
      >
        {formatTimeAgo(comment.createdAt)}
      </time>
    </div>
  );
}
