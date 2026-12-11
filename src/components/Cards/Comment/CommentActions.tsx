import { useEffect, useRef, useState, type ReactNode } from "react";
import { FaSpinner } from "react-icons/fa";
import {
  LuImage,
  LuMessageCircle,
  LuPencil,
  LuSend,
  LuThumbsUp,
  LuTrash2,
  LuX,
} from "react-icons/lu";
import {
  useAddReply,
  useDeleteComment,
  useToggleLikeComment,
  useUpdateComment,
} from "../../../hooks/useComments";
import type { TopComment } from "../../../types/PostType";
import type { User } from "../../../types/myProfile";
import { createPreviewUrl, revokePreviewUrl } from "../../../utils/media";
import Avatar from "../../shared/Avatar";
import CommentReplies from "./CommentReplies";

interface CommentActionsProps {
  comment: TopComment;
  postId?: string;
  isOwner: boolean;
  currentUser: User | null;
  renderReply: (reply: TopComment) => ReactNode;
}

export default function CommentActions({
  comment,
  postId,
  isOwner,
  currentUser,
  renderReply,
}: CommentActionsProps) {
  const serverLiked = Boolean(
    currentUser?._id && comment.likes?.includes(currentUser._id),
  );
  const [likedOverride, setLikedOverride] = useState<boolean | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content);
  const [showReplies, setShowReplies] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [replyImage, setReplyImage] = useState<File | null>(null);
  const [replyImagePreview, setReplyImagePreview] = useState<string | null>(
    null,
  );
  const replyFileInputRef = useRef<HTMLInputElement>(null);
  const liked = likedOverride ?? serverLiked;
  const likesCount = Math.max(
    0,
    (comment.likes?.length ?? 0) +
      (liked === serverLiked ? 0 : liked ? 1 : -1),
  );
  const { mutate: toggleLike, isPending: isLiking } = useToggleLikeComment();
  const { mutate: updateComment, isPending: isUpdating } = useUpdateComment();
  const { mutate: deleteComment, isPending: isDeleting } = useDeleteComment();
  const { mutate: addReply, isPending: isAddingReply } = useAddReply();

  useEffect(() => {
    return () => revokePreviewUrl(replyImagePreview);
  }, [replyImagePreview]);

  const handleReplyImageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setReplyImage(file);
    setReplyImagePreview(createPreviewUrl(file, replyImagePreview));
  };

  const handleRemoveReplyImage = () => {
    revokePreviewUrl(replyImagePreview);
    setReplyImage(null);
    setReplyImagePreview(null);
    if (replyFileInputRef.current) replyFileInputRef.current.value = "";
  };

  return (
    <>
      <div className="mt-1.5 flex items-center gap-4 px-2 text-[11px] font-medium text-slate-500">
        <button
          type="button"
          onClick={() => {
            const nextLiked = !liked;
            setLikedOverride(nextLiked);
            toggleLike(
              { postId, commentId: comment._id },
              { onError: () => setLikedOverride(null) },
            );
          }}
          disabled={!postId || isLiking}
          aria-pressed={liked}
          className={`inline-flex items-center gap-1 transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
            liked ? "font-semibold text-[#032881]" : "hover:text-[#032881]"
          }`}
        >
          {isLiking ? (
            <FaSpinner className="h-3 w-3 animate-spin" />
          ) : (
            <LuThumbsUp
              className={`h-3 w-3 ${liked ? "fill-current" : ""}`}
            />
          )}
          <span>{likesCount} likes</span>
        </button>
        {postId && (
          <button
            type="button"
            onClick={() => setShowReplies((show) => !show)}
            aria-expanded={showReplies}
            className="inline-flex items-center gap-1 hover:text-slate-800"
          >
            <LuMessageCircle className="h-3 w-3" />
            {comment.repliesCount
              ? `Reply (${comment.repliesCount})`
              : "Reply"}
          </button>
        )}
        {postId && isOwner && (
          <>
            <button
              type="button"
              onClick={() => {
                setEditContent(comment.content);
                setIsEditing((editing) => !editing);
              }}
              disabled={isUpdating || isDeleting}
              className="inline-flex items-center gap-1 hover:text-[#032881] disabled:opacity-60"
            >
              <LuPencil className="h-3 w-3" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                if (!window.confirm("Delete this comment?")) return;
                deleteComment({ postId, commentId: comment._id });
              }}
              disabled={isUpdating || isDeleting}
              className="inline-flex items-center gap-1 text-rose-600 hover:text-rose-700 disabled:opacity-60"
            >
              {isDeleting ? (
                <FaSpinner className="h-3 w-3 animate-spin" />
              ) : (
                <LuTrash2 className="h-3 w-3" />
              )}
              Delete
            </button>
          </>
        )}
      </div>
      {isEditing && postId && (
        <form
          className="mt-3 space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!editContent.trim()) return;

            const formData = new FormData();
            formData.append("content", editContent.trim());
            updateComment(
              { postId, commentId: comment._id, formData },
              { onSuccess: () => setIsEditing(false) },
            );
          }}
        >
          <label className="sr-only" htmlFor={`edit-comment-${comment._id}`}>
            Edit comment
          </label>
          <textarea
            id={`edit-comment-${comment._id}`}
            rows={2}
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
            disabled={isUpdating}
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#032881] focus:ring-2 focus:ring-[#032881]/10 disabled:opacity-60"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              disabled={isUpdating}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-60"
            >
              <LuX className="h-3.5 w-3.5" />
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUpdating || !editContent.trim()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#032881] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#062F96] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isUpdating && <FaSpinner className="h-3 w-3 animate-spin" />}
              Save
            </button>
          </div>
        </form>
      )}
      {showReplies && postId && (
        <div className="mt-3 space-y-3 border-l-2 border-[#E5EAF2] pl-3 sm:pl-4">
          <form
            className="flex items-start gap-2"
            onSubmit={(event) => {
              event.preventDefault();
              if (!replyContent.trim() && !replyImage) return;

              const formData = new FormData();
              if (replyContent.trim()) {
                formData.append("content", replyContent.trim());
              }
              if (replyImage) {
                formData.append("image", replyImage);
              }
              addReply(
                { postId, commentId: comment._id, formData },
                {
                  onSuccess: () => {
                    setReplyContent("");
                    handleRemoveReplyImage();
                  },
                },
              );
            }}
          >
            <Avatar
              src={currentUser?.photo}
              name={currentUser?.name}
              sizeClass="h-8 w-8"
            />
            <label className="sr-only" htmlFor={`reply-${comment._id}`}>
              Write a reply
            </label>
            <input
              id={`reply-${comment._id}`}
              value={replyContent}
              onChange={(event) => setReplyContent(event.target.value)}
              disabled={isAddingReply}
              placeholder="Write a reply..."
              className="min-w-0 flex-1 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs outline-none focus:border-[#032881] focus:ring-2 focus:ring-[#032881]/10 disabled:opacity-60"
            />
            <input
              ref={replyFileInputRef}
              type="file"
              accept="image/*"
              onChange={handleReplyImageChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => replyFileInputRef.current?.click()}
              disabled={isAddingReply}
              aria-label="Attach image to reply"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#032881] disabled:opacity-50"
            >
              <LuImage className="h-4 w-4" />
            </button>
            <button
              type="submit"
              disabled={isAddingReply || (!replyContent.trim() && !replyImage)}
              aria-label="Send reply"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#032881] text-white hover:bg-[#062F96] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAddingReply ? (
                <FaSpinner className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LuSend className="h-3.5 w-3.5" />
              )}
            </button>
          </form>
          {replyImagePreview && (
            <div className="relative ml-10 w-fit">
              <img
                src={replyImagePreview}
                alt="Reply attachment preview"
                className="h-20 w-20 rounded-lg border border-slate-200 object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveReplyImage}
                disabled={isAddingReply}
                aria-label="Remove reply image"
                className="absolute -right-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-800 text-white shadow-sm hover:bg-slate-700 disabled:opacity-50"
              >
                <LuX className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
          <CommentReplies
            postId={postId}
            commentId={comment._id}
            renderReply={renderReply}
          />
        </div>
      )}
    </>
  );
}
