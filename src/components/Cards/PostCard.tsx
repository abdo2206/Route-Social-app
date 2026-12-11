import { useContext, useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import {
  LuCheck,
  LuImage,
  LuMaximize2,
  LuMessageCircle,
  LuRepeat2,
  LuSend,
  LuShare2,
  LuThumbsUp,
  LuX,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import { useAddComment } from "../../hooks/useComments";
import { useToggleLikePost } from "../../hooks/usePosts";
import type { PostType } from "../../types/PostType";
import { formatFullDate, formatTimeAgo } from "../../utils/date";
import { createPreviewUrl, revokePreviewUrl } from "../../utils/media";
import { getStoredUserProfile } from "../../utils/user";
import ResharePostButton from "./ResharePostButton";
import EditPost from "../Model/EditPost";
import Avatar from "../shared/Avatar";
import ImageLightbox from "../shared/ImageLightbox";
import PostOptionsMenu from "../shared/PostOptionsMenu";
import PrivacyBadge from "../shared/PrivacyBadge";
import CommentCard from "./CommentCard";

interface PostCardProps {
  post: PostType;
}

export default function PostCard({ post }: PostCardProps) {
  const context = useContext(UserContext);
  const currentUser = context?.userProfile ?? getStoredUserProfile();
  const isLikedByUser = currentUser?._id
    ? Boolean(post.likes?.includes(currentUser._id))
    : false;

  const [liked, setLiked] = useState(isLikedByUser);
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [copied, setCopied] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [commentContent, setCommentContent] = useState("");
  const [commentImage, setCommentImage] = useState<File | null>(null);
  const [commentPreview, setCommentPreview] = useState<string | null>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);
  const commentFileRef = useRef<HTMLInputElement>(null);

  const { mutate: toggleLike, isPending: isLiking } = useToggleLikePost(
    post._id,
  );
  const { mutate: addComment, isPending: isAddingComment } = useAddComment();

  useEffect(() => {
    setLiked(isLikedByUser);
  }, [isLikedByUser]);

  useEffect(() => {
    setLikesCount(post.likesCount);
  }, [post.likesCount]);

  useEffect(() => {
    return () => revokePreviewUrl(commentPreview);
  }, [commentPreview]);

  const handleCommentImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCommentImage(file);
    setCommentPreview(createPreviewUrl(file, commentPreview));
  };

  const handleRemoveCommentImage = () => {
    revokePreviewUrl(commentPreview);
    setCommentImage(null);
    setCommentPreview(null);
    if (commentFileRef.current) commentFileRef.current.value = "";
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim() && !commentImage) return;

    const formData = new FormData();
    if (commentContent.trim()) {
      formData.append("content", commentContent.trim());
    }
    if (commentImage) {
      formData.append("image", commentImage);
    }

    addComment(
      { postId: post._id, formData },
      {
        onSuccess: () => {
          setCommentContent("");
          handleRemoveCommentImage();
        },
      },
    );
  };

  const isOwner = Boolean(
    currentUser?._id && post.user._id === currentUser._id,
  );
  const detailsUrl = `/postDetails/${post._id}`;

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

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${detailsUrl}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard is unavailable
    }
  };

  return (
    <>
      <article className="w-full overflow-hidden rounded-xl border border-[#E5EAF2] bg-white shadow-[var(--shadow-card)] transition-colors duration-200 hover:border-slate-300">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 p-3.5 pb-2.5 sm:p-5 sm:pb-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link to={`/userProfile/${post.user._id}`}>
              <Avatar
                src={post.user.photo}
                name={post.user.name}
                sizeClass="h-10 w-10 sm:h-11 sm:w-11 ring-2 ring-[#032881]/10"
              />
            </Link>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-sm font-semibold text-slate-900 sm:text-[15px]">
                  {post.user.name}
                </h3>
                {post.isShare && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#032881]/10 px-2 py-0.5 text-[11px] font-medium text-[#032881]">
                    <LuRepeat2 className="h-3 w-3" />
                    Shared
                  </span>
                )}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500">
                <span className="max-w-[140px] truncate sm:max-w-none">
                  @{post.user.username}
                </span>
                <span aria-hidden="true">•</span>
                <Link
                  to={detailsUrl}
                  title={formatFullDate(post.createdAt)}
                  className="hover:text-[#032881] hover:underline"
                >
                  <time dateTime={post.createdAt}>
                    {formatTimeAgo(post.createdAt)}
                  </time>
                </Link>
                <span aria-hidden="true">•</span>
                <PrivacyBadge privacy={post.privacy} />
              </div>
            </div>
          </div>

          <PostOptionsMenu
            postId={post._id}
            isOwner={isOwner}
            isBookmarked={post.bookmarked}
            onEdit={() => setIsEditing(true)}
          />
        </div>

        {/* Body (links to Post Details) */}
        {post.body && (
          <Link to={detailsUrl} className="block px-3.5 pb-3 sm:px-5">
            <p className="whitespace-pre-line break-words text-sm leading-relaxed text-slate-800 transition-colors hover:text-slate-950 sm:text-[15px]">
              {post.body}
            </p>
          </Link>
        )}

        {/* Shared Post Preview */}
        {post.isShare && post.sharedPost && (
          <div className="mx-3.5 mb-3 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 sm:mx-5 sm:p-3.5">
            {post.sharedPost.user && (
              <Link to={`/userProfile/${post.sharedPost.user._id}`} className="block">
                <div className="mb-2 flex items-center gap-2">
                  {post.sharedPost.user.photo && (
                    <img
                      src={post.sharedPost.user.photo}
                      alt={post.sharedPost.user.name}
                      className="h-7 w-7 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div className="min-w-0 text-xs">
                    <span className="font-semibold text-slate-800">
                      {post.sharedPost.user.name}
                  </span>{" "}
                  <span className="truncate text-slate-500">
                    @{post.sharedPost.user.username}
                  </span>
                </div>
              </div>
            </Link>
            )}
            
            {post.sharedPost.body && (
              <p className="break-words text-xs leading-relaxed text-slate-700 sm:text-sm">
                {post.sharedPost.body}
              </p>
            )}
            {post.sharedPost.image && (
              <button
                type="button"
                onClick={() => setLightboxImage(post.sharedPost.image)}
                className="group relative mt-2.5 block w-full cursor-zoom-in overflow-hidden rounded-lg"
              >
                <img
                  src={post.sharedPost.image}
                  alt="Shared post attachment"
                  className="max-h-60 w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.01] sm:max-h-72"
                />
              </button>
            )}
          </div>
        )}

        {/* Post Image (click to open Lightbox) */}
        {post.image && (
          <div className="px-3.5 pb-3 sm:px-5">
            <button
              type="button"
              onClick={() => setLightboxImage(post.image)}
              aria-label="Open image"
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-100 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-[#032881]/40"
            >
              <img
                src={post.image}
                alt="Post attachment"
                className="max-h-72 w-full object-cover transition-transform duration-300 group-hover:scale-[1.01] sm:max-h-[420px] md:max-h-[480px]"
              />
              <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                <LuMaximize2 className="h-4 w-4" />
              </span>
            </button>
          </div>
        )}

        {/* Engagement Counts */}
        <div className="flex items-center justify-between border-t border-slate-100 px-3.5 py-2.5 text-xs text-slate-500 sm:px-5">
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
            {likesCount}
          </span>
          <Link
            to={detailsUrl}
            className="flex items-center gap-3 hover:text-[#032881] sm:gap-4"
          >
            <span>{post.commentsCount} comments</span>
            <span>{post.sharesCount} shares</span>
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-1 border-t border-slate-100 px-2 py-1.5 sm:px-3">
          <button
            type="button"
            onClick={handleToggleLike}
            disabled={isLiking}
            aria-pressed={liked}
            className={`flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-medium transition-all active:scale-95 disabled:opacity-70 sm:gap-1.5 sm:py-2.5 sm:text-xs ${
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
            onClick={() => commentInputRef.current?.focus()}
            className="flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-medium text-slate-600 transition-all hover:bg-slate-100 hover:text-slate-900 active:scale-95 sm:gap-1.5 sm:py-2.5 sm:text-xs"
          >
            <LuMessageCircle className="h-4 w-4 shrink-0" />
            <span>Comment</span>
          </button>

          <ResharePostButton
            postId={post._id}
            className="flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-medium text-slate-600 transition-colors hover:bg-[#032881]/5 hover:text-[#032881] sm:gap-1.5 sm:py-2.5 sm:text-xs"
          />

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-medium text-slate-600 transition-all hover:bg-emerald-50 hover:text-emerald-600 active:scale-95 sm:gap-1.5 sm:py-2.5 sm:text-xs"
          >
            {copied ? (
              <>
                <LuCheck className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-emerald-600">Copied</span>
              </>
            ) : (
              <>
                <LuShare2 className="h-4 w-4 shrink-0" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {/* Top Comment Preview (links to Post Details) */}
        {post.topComment && (
          <Link
            to={detailsUrl}
            className="block border-t border-slate-100 bg-slate-50/70 px-3.5 py-3 transition-colors hover:bg-slate-100/70 sm:px-5"
          >
            <CommentCard comment={post.topComment} compact />
          </Link>
        )}

        {/* Quick Comment Composer */}
        <form
          onSubmit={handleSubmitComment}
          className="border-t border-slate-100 bg-slate-50/50 px-3.5 py-2.5 sm:px-5"
        >
          <div className="flex items-center gap-2">
            <Avatar
              src={currentUser?.photo}
              name={currentUser?.name}
              sizeClass="h-8 w-8 ring-1 ring-slate-200"
              textSizeClass="text-[11px]"
            />
            <input
              ref={commentInputRef}
              type="text"
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              disabled={isAddingComment}
              placeholder="Write a comment..."
              className="h-9 flex-1 rounded-full border border-slate-200 bg-white px-3.5 text-xs text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#032881] focus:ring-2 focus:ring-[#032881]/15 disabled:opacity-60 sm:text-sm"
            />
            <input
              ref={commentFileRef}
              type="file"
              accept="image/*"
              onChange={handleCommentImageChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => commentFileRef.current?.click()}
              disabled={isAddingComment}
              aria-label="Attach image to comment"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#032881] active:scale-95 disabled:opacity-50"
            >
              <LuImage className="h-4 w-4" />
            </button>
            <button
              type="submit"
              disabled={
                isAddingComment || (!commentContent.trim() && !commentImage)
              }
              aria-label="Send comment"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#032881] text-white shadow-xs transition-all hover:bg-[#062F96] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isAddingComment ? (
                <FaSpinner className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LuSend className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {commentPreview && (
            <div className="relative mt-2.5 ml-10 inline-block overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={commentPreview}
                alt="Comment attachment preview"
                className="max-h-32 rounded-xl object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveCommentImage}
                disabled={isAddingComment}
                aria-label="Remove comment image"
                className="absolute right-1.5 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-colors hover:bg-black/80"
              >
                <LuX className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </form>
      </article>

      {isEditing && (
        <EditPost
          post={post}
          user={currentUser}
          onClose={() => setIsEditing(false)}
        />
      )}

      <ImageLightbox src={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}
