import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import type { TopComment } from "../../types/PostType";
import { getStoredUserProfile } from "../../utils/user";
import Avatar from "../shared/Avatar";
import CommentActions from "./Comment/CommentActions";
import CommentContent from "./Comment/CommentContent";
import CommentHeader from "./Comment/CommentHeader";

interface CommentCardProps {
  comment: TopComment;
  compact?: boolean;
  interactive?: boolean;
  postId?: string;
  depth?: number;
}

export default function CommentCard({
  comment,
  compact = false,
  interactive = false,
  postId,
  depth = 0,
}: CommentCardProps) {
  const context = useContext(UserContext);
  const currentUser = context?.userProfile ?? getStoredUserProfile();
  const isOwner = currentUser?._id === comment.commentCreator._id;
  const creatorUrl = `/userProfile/${comment.commentCreator._id}`;

  const creatorAvatar = (
    <Avatar
      src={comment.commentCreator.photo}
      name={comment.commentCreator.name}
      sizeClass="mt-0.5 h-8 w-8 ring-1 ring-slate-200"
      textSizeClass="text-[11px]"
    />
  );

  return (
    <div className="flex items-start gap-2.5">
      {compact ? (
        creatorAvatar
      ) : (
        <Link to={creatorUrl} className="shrink-0">
          {creatorAvatar}
        </Link>
      )}

      <div className="min-w-0 flex-1">
        <div
          className={`rounded-2xl px-3.5 py-2.5 ring-1 ring-slate-200/70 ${
            compact ? "bg-white shadow-2xs" : "bg-slate-50"
          }`}
        >
          <CommentHeader comment={comment} compact={compact} />
          <CommentContent comment={comment} compact={compact} />
        </div>

        {(!compact || interactive) && (
          <CommentActions
            comment={comment}
            postId={postId}
            isOwner={isOwner}
            currentUser={currentUser}
            renderReply={(reply) => (
              <CommentCard
                comment={reply}
                postId={postId}
                depth={depth + 1}
              />
            )}
          />
        )}
      </div>
    </div>
  );
}
