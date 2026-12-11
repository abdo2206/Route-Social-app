import type { ReactNode } from "react";
import { useCommentReplies } from "../../../hooks/useComments";
import type { TopComment } from "../../../types/PostType";
import CommentSkeleton from "../../skeletonLoading/CommentSkeleton";
import { EmptyState, ErrorState } from "../../shared/StateCard";

interface CommentRepliesProps {
  postId: string;
  commentId: string;
  renderReply: (reply: TopComment) => ReactNode;
}

export default function CommentReplies({
  postId,
  commentId,
  renderReply,
}: CommentRepliesProps) {
  const { data, isLoading, isError, refetch } = useCommentReplies(
    postId,
    commentId,
  );
  const replies: TopComment[] = Array.isArray(data) ? data : [];

  if (isLoading) return <CommentSkeleton count={2} />;
  if (isError) {
    return (
      <ErrorState
        title="Failed to load replies"
        description="Something went wrong while fetching replies."
        onRetry={() => void refetch()}
      />
    );
  }
  if (replies.length === 0) {
    return (
      <EmptyState
        title="No replies yet"
        description="Be the first to reply to this comment."
      />
    );
  }

  return (
    <div className="space-y-3">
      {replies.map((reply) => (
        <div key={reply._id}>{renderReply(reply)}</div>
      ))}
    </div>
  );
}
