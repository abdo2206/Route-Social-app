import { LuArrowLeft, LuBookmark, LuRefreshCw } from "react-icons/lu";
import { Link } from "react-router-dom";
import PostCard from "../../components/Cards/PostCard";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import PostCardSkeleton from "../../components/skeletonLoading/PostCardSkeleton";
import { useUserBookmarkedPosts } from "../../hooks/usePosts";
import type { Bookmark } from "../../types/BookMarks";

export default function BookMarksPage() {
  const { data, isLoading, isError, isFetching, refetch } =
    useUserBookmarkedPosts();

  const bookmarks: Bookmark[] = Array.isArray(data) ? data : [];

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Header */}
        <header className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-white px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              aria-label="Back to home feed"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <LuArrowLeft className="h-4 w-4" />
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#032881] text-white shadow-xs">
                <LuBookmark className="h-4 w-4" />
              </span>
              <div>
                <h1 className="text-base font-bold text-slate-900 sm:text-lg">
                  Saved Posts
                </h1>
                <p className="text-xs text-slate-500">
                  Posts you bookmarked for later
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isLoading && !isError && (
              <span className="hidden rounded-full bg-[#032881]/10 px-2.5 py-1 text-xs font-semibold text-[#032881] sm:inline-flex">
                {bookmarks.length} saved
              </span>
            )}
            <button
              type="button"
              onClick={() => refetch()}
              disabled={isFetching}
              aria-label="Refresh saved posts"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-95 disabled:opacity-60"
            >
              <LuRefreshCw
                className={`h-3.5 w-3.5 ${
                  isFetching ? "animate-spin text-[#032881]" : ""
                }`}
              />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* Loading State */}
        {isLoading && <PostCardSkeleton count={4} />}

        {/* Error State */}
        {isError && !isLoading && (
          <ErrorState
            title="Failed to load saved posts"
            description="Something went wrong while fetching your bookmarks."
            backTo="/"
            onRetry={() => refetch()}
          />
        )}

        {/* Empty State */}
        {!isLoading && !isError && bookmarks.length === 0 && (
          <EmptyState
            title="No saved posts yet"
            description="Posts you bookmark from the feed will appear here."
          />
        )}

        {/* Bookmarks Feed */}
        {!isLoading && !isError && bookmarks.length > 0 && (
          <div className="space-y-4 sm:space-y-5">
            {bookmarks.map((bookmark) => (
              <PostCard key={bookmark._id} post={bookmark} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
