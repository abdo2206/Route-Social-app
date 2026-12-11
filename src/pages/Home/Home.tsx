import { useState } from "react";
import { LuGlobe, LuUsers } from "react-icons/lu";
import CreatePostSection from "../../components/Cards/CreatePostSection";
import PostCardSkeleton from "../../components/skeletonLoading/PostCardSkeleton";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import type { PostType } from "../../types/PostType";
import PostCard from "../../components/Cards/PostCard";
import { useHomeFeedPosts, usePosts } from "../../hooks/usePosts";

type FeedMode = "all" | "following";

interface FeedContentProps {
  posts: PostType[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  mode: FeedMode;
}

function FeedContent({
  posts,
  isLoading,
  isError,
  onRetry,
  mode,
}: FeedContentProps) {
  if (isLoading) return <PostCardSkeleton count={5} />;

  if (isError) {
    return (
      <ErrorState
        title="Failed to load posts"
        description="Something went wrong while fetching your feed."
        onRetry={onRetry}
      />
    );
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        title={mode === "following" ? "No posts from your network yet" : "No posts yet"}
        description={
          mode === "following"
            ? "Posts from people you follow will appear here."
            : "Check back later for new updates from your network."
        }
      />
    );
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}

function AllPostsFeed() {
  const { data, isLoading, isError, refetch } = usePosts();

  return (
    <FeedContent
      posts={data ?? []}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
      mode="all"
    />
  );
}

function FollowingPostsFeed() {
  const { data, isLoading, isError, refetch } = useHomeFeedPosts(10);

  return (
    <FeedContent
      posts={data ?? []}
      isLoading={isLoading}
      isError={isError}
      onRetry={() => void refetch()}
      mode="following"
    />
  );
}

export default function HomePage() {
  const [feedMode, setFeedMode] = useState<FeedMode>("all");

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-2xl">
        <header className="mb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[#172033]">
            Home feed
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            {feedMode === "following"
              ? "Updates from people you follow."
              : "Catch up with your community."}
          </p>
        </header>

        <div
          role="group"
          aria-label="Choose which posts to see"
          className="mb-5 inline-flex rounded-lg border border-[#E5EAF2] bg-white p-1"
        >
          <button
            type="button"
            aria-pressed={feedMode === "all"}
            onClick={() => setFeedMode("all")}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              feedMode === "all"
                ? "bg-[#EAF0FF] text-[#032881]"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <LuGlobe aria-hidden="true" className="h-4 w-4" />
            All posts
          </button>
          <button
            type="button"
            aria-pressed={feedMode === "following"}
            onClick={() => setFeedMode("following")}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              feedMode === "following"
                ? "bg-[#EAF0FF] text-[#032881]"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            <LuUsers aria-hidden="true" className="h-4 w-4" />
            Following
          </button>
        </div>

        <CreatePostSection />
        {feedMode === "all" ? <AllPostsFeed /> : <FollowingPostsFeed />}
      </div>
    </section>
  );
}
