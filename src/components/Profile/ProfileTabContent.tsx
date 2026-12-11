import type { PostType } from "../../types/PostType";
import type { Follow } from "../../types/usersProfile";
import PostCard from "../Cards/PostCard";
import { EmptyState, ErrorState } from "../shared/StateCard";
import PostCardSkeleton from "../skeletonLoading/PostCardSkeleton";
import ProfileConnectionList from "./ProfileConnectionList";
import ProfileSavedPosts from "./ProfileSavedPosts";
import type { ProfileTab } from "./ProfileSectionTabs";

interface ProfileTabContentProps {
  activeTab: ProfileTab;
  profileName: string;
  posts: PostType[];
  isPostsLoading: boolean;
  isPostsError: boolean;
  onRetryPosts: () => void;
  followers: Follow[];
  following: Follow[];
  isConnectionsLoading: boolean;
  savedCount: number;
  isOwnProfile: boolean;
}

export default function ProfileTabContent({
  activeTab,
  profileName,
  posts,
  isPostsLoading,
  isPostsError,
  onRetryPosts,
  followers,
  following,
  isConnectionsLoading,
  savedCount,
  isOwnProfile,
}: ProfileTabContentProps) {
  return (
    <section
      id="profile-tab-content"
      role="tabpanel"
      aria-labelledby={`profile-tab-${activeTab}`}
      className="space-y-4"
    >
      {activeTab === "posts" && (
        <>
          <div className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white px-4 py-3.5 sm:px-5">
            <h2 className="text-sm font-bold text-slate-900 sm:text-base">
              {profileName}&apos;s Posts
            </h2>
            {!isPostsLoading && !isPostsError && (
              <span className="rounded-full bg-[#032881]/10 px-2.5 py-0.5 text-xs font-semibold text-[#032881]">
                {posts.length} posts
              </span>
            )}
          </div>

          {isPostsLoading && <PostCardSkeleton count={3} />}

          {isPostsError && !isPostsLoading && (
            <ErrorState
              title="Failed to load posts"
              description="Something went wrong while fetching posts."
              onRetry={onRetryPosts}
            />
          )}

          {!isPostsLoading && !isPostsError && posts.length === 0 && (
            <EmptyState
              title="No posts yet"
              description="This user hasn't shared any posts yet."
            />
          )}

          {!isPostsLoading && !isPostsError && posts.length > 0 && (
            <div className="space-y-4">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "followers" && (
        <>
          <h2 className="text-base font-semibold text-[#172033]">Followers</h2>
          <ProfileConnectionList
            users={followers}
            relationship="followers"
            isLoading={isConnectionsLoading}
          />
        </>
      )}

      {activeTab === "following" && (
        <>
          <h2 className="text-base font-semibold text-[#172033]">Following</h2>
          <ProfileConnectionList
            users={following}
            relationship="following"
            isLoading={isConnectionsLoading}
          />
        </>
      )}

      {activeTab === "saved" && (
        <>
          <h2 className="text-base font-semibold text-[#172033]">
            Saved posts
          </h2>
          {isOwnProfile ? (
            <ProfileSavedPosts />
          ) : savedCount === 0 ? (
            <EmptyState
              title="No saved posts"
              description="This user hasn't saved any posts."
            />
          ) : (
            <EmptyState
              title="Saved posts are private"
              description="Saved post details are only available to the account owner."
            />
          )}
        </>
      )}
    </section>
  );
}
