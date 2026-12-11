import { useContext, useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import {
  LuArrowLeft,
  LuBookmark,
  LuImage,
  LuMaximize2,
  LuMessageCircle,
  LuRefreshCw,
  LuRepeat2,
  LuSend,
  LuThumbsUp,
  LuX,
} from "react-icons/lu";
import { Link, useNavigate, useParams } from "react-router-dom";
import CommentCard from "../../components/Cards/CommentCard";
import Avatar from "../../components/shared/Avatar";
import PostOptionsMenu from "../../components/shared/PostOptionsMenu";
import PrivacyBadge from "../../components/shared/PrivacyBadge";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import CommentSkeleton from "../../components/skeletonLoading/CommentSkeleton";
import PostDetailsSkeleton from "../../components/skeletonLoading/PostDetailsSkeleton";
import { UserContext } from "../../context/userContext";
import { useAddComment, usePostComments } from "../../hooks/useComments";
import {
  usePostDetails,
  useToggleLikePost,
} from "../../hooks/usePosts";
import type { TopComment } from "../../types/PostType";
import { formatFullDate, formatTimeAgo } from "../../utils/date";
import { createPreviewUrl, revokePreviewUrl } from "../../utils/media";
import { getStoredUserProfile } from "../../utils/user";
import ImageLightbox from "../../components/shared/ImageLightbox";
import ResharePostButton from "../../components/Cards/ResharePostButton";

export default function PostDetailsPage() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const context = useContext(UserContext);
  const currentUser = context?.userProfile ?? getStoredUserProfile();

  const [content, setContent] = useState("");
  const [commentImage, setCommentImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isError, refetch } = usePostDetails(postId);
  const {
    data: commentsData,
    isLoading: isCommentsLoading,
    isError: isCommentsError,
    refetch: refetchComments,
  } = usePostComments(postId);
  const { mutate: addComment, isPending: isAddingComment } = useAddComment();
  const { mutate: toggleLike, isPending: isLiking } = useToggleLikePost(
    postId ?? "",
  );

  const isLikedByUser = currentUser?._id
    ? Boolean(data?.likes?.includes(currentUser._id))
    : false;
  const [liked, setLiked] = useState(isLikedByUser);
  const [likesCount, setLikesCount] = useState<number>(data?.likesCount ?? 0);

  useEffect(() => {
    setLiked(isLikedByUser);
  }, [isLikedByUser]);

  useEffect(() => {
    if (typeof data?.likesCount === "number") {
      setLikesCount(data.likesCount);
    }
  }, [data?.likesCount]);

  const handleToggleLike = () => {
    const prevLiked = liked;
    const prevCount = likesCount;
    const nextLiked = !prevLiked;

    setLiked(nextLiked);
    setLikesCount(nextLiked ? prevCount + 1 : Math.max(0, prevCount - 1));

    toggleLike(undefined, {
      onError: () => {
        setLiked(prevLiked);
        setLikesCount(prevCount);
      },
    });
  };

  useEffect(() => {
    return () => revokePreviewUrl(previewUrl);
  }, [previewUrl]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCommentImage(file);
    setPreviewUrl(createPreviewUrl(file, previewUrl));
  };

  const handleRemoveImage = () => {
    revokePreviewUrl(previewUrl);
    setCommentImage(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && !commentImage) return;

    const formData = new FormData();
    if (content.trim()) {
      formData.append("content", content.trim());
    }
    if (commentImage) {
      formData.append("image", commentImage);
    }

    addComment(
      { postId, formData },
      {
        onSuccess: () => {
          setContent("");
          handleRemoveImage();
        },
      },
    );
  };

  const comments: TopComment[] = Array.isArray(commentsData)
    ? commentsData
    : [];

  if (isLoading) return <PostDetailsSkeleton />;

  if (isError || !data) {
    return (
      <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-8 sm:px-4">
        <div className="mx-auto max-w-2xl">
          <ErrorState
            title="Could not load post"
            description="The post may have been removed or an error occurred while fetching it."
            backTo="/"
            onRetry={() => refetch()}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-2xl space-y-4">
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-white px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              aria-label="Back to home feed"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <LuArrowLeft className="h-4 w-4" />
            </Link>
            <h1 className="text-sm font-bold text-slate-900 sm:text-base">
              Post Details
            </h1>
          </div>
          <span className="rounded-full bg-[#032881]/10 px-2.5 py-1 text-[11px] font-semibold capitalize text-[#032881]">
            {data.privacy || "public"}
          </span>
        </header>

        {/* Main Post Card */}
        <article className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white">
          {/* Author Header */}
          <div className="flex items-start justify-between gap-3 p-4 pb-3 sm:p-5 sm:pb-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <Link to={`/userProfile/${data.user._id}`}>
                <img
                  src={data.user.photo}
                  alt={data.user.name}
                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-[#032881]/10 sm:h-12 sm:w-12"
                />
              </Link>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                    {data.user.name}
                  </h2>
                  {data.isShare && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#032881]/10 px-2 py-0.5 text-[11px] font-medium text-[#032881]">
                      <LuRepeat2 className="h-3 w-3" />
                      Shared
                    </span>
                  )}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
                  <span className="truncate">@{data.user.username}</span>
                  <span aria-hidden="true">•</span>
                  <time
                    dateTime={data.createdAt}
                    title={formatFullDate(data.createdAt)}
                  >
                    {formatTimeAgo(data.createdAt)}
                  </time>
                  <span aria-hidden="true">•</span>
                  <PrivacyBadge privacy={data.privacy} showLabel />
                </div>
              </div>
            </div>

            <PostOptionsMenu
              postId={data._id}
              isOwner={Boolean(
                currentUser?._id && data.user._id === currentUser._id,
              )}
              onDeleted={() => navigate("/")}
            />
          </div>

          {/* Post Body */}
          {data.body && (
            <p className="whitespace-pre-line break-words px-4 pb-4 text-sm leading-relaxed text-slate-800 sm:px-5 sm:text-base">
              {data.body}
            </p>
          )}

          {/* Shared Post Preview */}
          {data.isShare && data.sharedPost && (
            <div className="mx-4 mb-4 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 sm:mx-5">
              {data.sharedPost.user && (
                <div className="mb-2 flex items-center gap-2">
                  {data.sharedPost.user.photo && (
                    <img
                      src={data.sharedPost.user.photo}
                      alt={data.sharedPost.user.name}
                      className="h-7 w-7 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div className="min-w-0 text-xs">
                    <span className="font-semibold text-slate-800">
                      {data.sharedPost.user.name}
                    </span>{" "}
                    <span className="truncate text-slate-500">
                      @{data.sharedPost.user.username}
                    </span>
                  </div>
                </div>
              )}
              {data.sharedPost.body && (
                <p className="break-words text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {data.sharedPost.body}
                </p>
              )}
              {data.sharedPost.image && (
                <img
                  src={data.sharedPost.image}
                  alt="Shared post attachment"
                  className="mt-2.5 max-h-80 w-full rounded-lg object-cover"
                />
              )}
            </div>
          )}

          {/* Post Image */}
          {data.image && (
            <div className="px-4 pb-4 sm:px-5">
              <div className="overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
                <button
                  type="button"
                  onClick={() => setLightboxImage(data.image)}
                  aria-label="Open image"
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-100 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-[#032881]/40"
                >
                  <img
                    src={data.image}
                    alt="Post attachment"
                    className="max-h-[560px] w-full object-cover"
                  />
                  <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                    <LuMaximize2 className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Engagement Counts */}
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500 sm:px-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                  liked
                    ? "bg-[#032881] text-white"
                    : "bg-[#032881]/10 text-[#032881]"
                }`}
              >
                <LuThumbsUp className="h-3 w-3" />
              </span>
              {likesCount} likes
            </span>
            <div className="flex items-center gap-4">
              <span>{data.commentsCount} comments</span>
              <span>{data.sharesCount} shares</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-4 gap-1 border-t border-slate-100 px-2 py-1.5 sm:px-3">
            <button
              type="button"
              onClick={handleToggleLike}
              disabled={isLiking}
              aria-pressed={liked}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium transition-all active:scale-95 disabled:opacity-70 ${
                liked
                  ? "bg-[#032881]/10 font-semibold text-[#032881]"
                  : "text-slate-600 hover:bg-[#032881]/8 hover:text-[#032881]"
              }`}
            >
              <LuThumbsUp
                className={`h-4 w-4 shrink-0 ${liked ? "fill-current" : ""}`}
              />
              <span>{liked ? "Liked" : "Like"}</span>
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900 active:scale-95"
            >
              <LuMessageCircle className="h-4 w-4 shrink-0" />
              <span>Comment</span>
            </button>

            <ResharePostButton
              postId={data._id}
              className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-[#032881]/5 hover:text-[#032881]"
            />

            <button
              type="button"
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-medium transition-all active:scale-95 ${
                data.bookmarked
                  ? "bg-[#032881]/10 text-[#032881]"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <LuBookmark
                className={`h-4 w-4 shrink-0 ${
                  data.bookmarked ? "fill-current" : ""
                }`}
              />
              <span>{data.bookmarked ? "Saved" : "Save"}</span>
            </button>
          </div>
        </article>

        {/* Comments Section */}
        <section className="rounded-xl border border-[#E5EAF2] bg-white p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 sm:text-base">
              Comments ({data.commentsCount})
            </h2>
          </div>

          {/* Comment Composer */}
          <form onSubmit={handleSubmitComment} className="mb-5">
            <div className="flex items-center gap-2.5">
              <Avatar
                src={currentUser?.photo}
                name={currentUser?.name}
                sizeClass="h-9 w-9 ring-1 ring-slate-200"
              />
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                disabled={isAddingComment}
                placeholder="Write a comment..."
                className="h-10 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#032881] focus:bg-white focus:ring-2 focus:ring-[#032881]/15 disabled:opacity-60"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isAddingComment}
                aria-label="Attach image to comment"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#032881] active:scale-95 disabled:opacity-50"
              >
                <LuImage className="h-4 w-4" />
              </button>
              <button
                type="submit"
                disabled={isAddingComment || (!content.trim() && !commentImage)}
                aria-label="Send comment"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#032881] text-white shadow-xs transition-all hover:bg-[#062F96] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isAddingComment ? (
                  <FaSpinner className="h-4 w-4 animate-spin" />
                ) : (
                  <LuSend className="h-4 w-4" />
                )}
              </button>
            </div>

            {previewUrl && (
              <div className="relative mt-3 ml-11 inline-block overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <img
                  src={previewUrl}
                  alt="Comment attachment preview"
                  className="max-h-40 rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={isAddingComment}
                  aria-label="Remove comment image"
                  className="absolute right-1.5 top-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-colors hover:bg-black/80"
                >
                  <LuX className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </form>

          {/* Comments List */}
          {isCommentsLoading ? (
            <CommentSkeleton count={3} />
          ) : isCommentsError ? (
            <div className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-4 text-center">
              <p className="text-xs font-medium text-slate-700">
                Failed to load comments.
              </p>
              <button
                type="button"
                onClick={() => refetchComments()}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#032881] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#062F96]"
              >
                <LuRefreshCw className="h-3 w-3" />
                Retry
              </button>
            </div>
          ) : comments.length > 0 ? (
            <div className="space-y-3">
              {comments.map((comment) => (
                <CommentCard
                  key={comment._id}
                  comment={comment}
                  postId={postId}
                />
              ))}
            </div>
          ) : data.topComment ? (
            <div className="space-y-3">
              <CommentCard comment={data.topComment} postId={postId} />
            </div>
          ) : (
            <EmptyState
              title="No comments yet"
              description="Be the first to share your thoughts on this post."
            />
          )}
        </section>
      </div>
      <ImageLightbox
        src={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </section>
  );
}
