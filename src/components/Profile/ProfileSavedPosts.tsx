import PostCard from "../Cards/PostCard";
import { EmptyState, ErrorState } from "../shared/StateCard";
import PostCardSkeleton from "../skeletonLoading/PostCardSkeleton";
import { useUserBookmarkedPosts } from "../../hooks/usePosts";
import type { Bookmark } from "../../types/BookMarks";

export default function ProfileSavedPosts() {
  const { data, isLoading, isError, refetch } = useUserBookmarkedPosts();
  const bookmarks: Bookmark[] = Array.isArray(data) ? data : [];

  if (isLoading) return <PostCardSkeleton count={3} />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load saved posts"
        description="Something went wrong while fetching your bookmarks."
        onRetry={() => refetch()}
      />
    );
  }

  if (bookmarks.length === 0) {
    return (
      <EmptyState
        title="No saved posts"
        description="Posts you bookmark from the feed will appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      {bookmarks.map((bookmark) => (
        <PostCard key={bookmark._id} post={bookmark} />
      ))}
    </div>
  );
}
