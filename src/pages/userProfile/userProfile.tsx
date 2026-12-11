import { useContext, useState } from "react";
import {
  LuArrowLeft,
  LuCake,
  LuCalendar,
  LuMail,
  LuRefreshCw,
  LuUser,
  LuUserPlus,
} from "react-icons/lu";
import { Link, useParams } from "react-router-dom";
import ProfileSectionTabs, {
  type ProfileTab,
} from "../../components/Profile/ProfileSectionTabs";
import ProfileTabContent from "../../components/Profile/ProfileTabContent";
import Avatar from "../../components/shared/Avatar";
import { ErrorState } from "../../components/shared/StateCard";
import ProfileSkeleton from "../../components/skeletonLoading/ProfileSkeleton";
import { UserContext } from "../../context/userContext";
import { useUserPosts } from "../../hooks/usePosts";
import { useToggleFollowUser, useUserProfile } from "../../hooks/useProfile";
import type { PostType } from "../../types/PostType";
import type { UsersProfiles as UserProfileType } from "../../types/usersProfile";
import { formatProfileDates } from "../../utils/date";
import { getStoredUserProfile } from "../../utils/user";

interface FollowStateOverride {
  profileId: string;
  following: boolean;
  followersCount: number;
}

export default function UserProfile() {
  const { userId } = useParams();
  const context = useContext(UserContext);
  const currentUser = context?.userProfile ?? getStoredUserProfile();
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts");
  const [followStateOverride, setFollowStateOverride] =
    useState<FollowStateOverride | null>(null);
  const { mutate: toggleFollowUser, isPending: isTogglingFollow } =
    useToggleFollowUser();

  const {
    data: profileData,
    isLoading: isProfileLoading,
    isFetching: isProfileFetching,
    isError: isProfileError,
    refetch: refetchProfile,
  } = useUserProfile(userId);

  const profileResponse = profileData as UserProfileType | undefined;
  const profile = profileResponse?.user;

  const {
    data: postsData,
    isLoading: isPostsLoading,
    isError: isPostsError,
    isFetching: isPostsFetching,
    refetch: refetchPosts,
  } = useUserPosts(userId);

  const posts: PostType[] = Array.isArray(postsData) ? postsData : [];

  if (isProfileLoading) return <ProfileSkeleton />;

  if (isProfileError || !profile) {
    return (
      <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-8 sm:px-4">
        <div className="mx-auto max-w-2xl">
          <ErrorState
            title="Could not load user profile"
            description="This user may not exist or an error occurred while fetching their profile."
            backTo="/"
            onRetry={() => refetchProfile()}
          />
        </div>
      </section>
    );
  }

  const { formattedBirthday, formattedJoined } = formatProfileDates(profile);
  const isOwnProfile = currentUser?._id === profile._id;
  const followers = profile.followers;
  const following = profile.following;
  const currentFollowState =
    followStateOverride?.profileId === profile._id ? followStateOverride : null;
  const isFollowing =
    currentFollowState?.following ?? profileResponse?.isFollowing ?? false;
  const followersCount =
    currentFollowState?.followersCount ?? profile.followersCount;
  const followingCount = profile.followingCount;
  const savedCount = profile.bookmarksCount;

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-2xl space-y-5">
        {/* Profile Header Card */}
        <div className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white">
          {/* Cover Banner */}
          <div className="relative h-36 w-full bg-slate-200 sm:h-48">
            {profile.cover && (
              <img
                src={profile.cover}
                alt={`${profile.name} cover`}
                className="h-full w-full object-cover"
              />
            )}
            <Link
              to="/"
              className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-xl bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/55"
            >
              <LuArrowLeft className="h-3.5 w-3.5" />
              Feed
            </Link>
          </div>

          {/* Avatar + Identity */}
          <div className="px-4 pb-5 sm:px-6">
            <div className="-mt-12 mb-3 flex flex-wrap items-end justify-between gap-3 sm:-mt-14">
              <div className="rounded-full bg-white p-1 shadow-md">
                <Avatar
                  src={profile.photo}
                  name={profile.name}
                  sizeClass="h-20 w-20 sm:h-24 sm:w-24"
                  textSizeClass="text-xl"
                  showOnline
                  onlineDotClass="h-4 w-4 bottom-1 right-1"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {!isOwnProfile && (
                  <button
                    type="button"
                    onClick={() =>
                      toggleFollowUser(profile._id, {
                        onSuccess: (response) => {
                          setFollowStateOverride({
                            profileId: profile._id,
                            following: response.data.data.following,
                            followersCount: response.data.data.followersCount,
                          });
                        },
                      })
                    }
                    disabled={
                      isTogglingFollow || isProfileFetching || isProfileLoading
                    }
                    aria-label={`${isFollowing ? "Unfollow" : "Follow"} ${profile.name}`}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                      isFollowing
                        ? "border border-[#E5EAF2] bg-white text-slate-700 hover:bg-slate-50"
                        : "bg-[#032881] text-white hover:bg-[#062F96]"
                    }`}
                  >
                    {isFollowing ? (
                      <LuUser className="h-3.5 w-3.5" />
                    ) : (
                      <LuUserPlus className="h-3.5 w-3.5" />
                    )}
                    {isTogglingFollow
                      ? "Updating..."
                      : isFollowing
                        ? "Unfollow"
                        : "Follow"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    refetchProfile();
                    refetchPosts();
                  }}
                  disabled={isPostsFetching || isProfileFetching}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF2] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
                >
                  <LuRefreshCw
                    className={`h-3.5 w-3.5 ${
                      isPostsFetching || isProfileFetching
                        ? "animate-spin text-[#032881]"
                        : ""
                    }`}
                  />
                  Refresh
                </button>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {profile.name}
              </h1>
              <p className="text-sm text-slate-500">@{profile.username}</p>
            </div>

            {/* Info Chips */}
            <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
              {profile.email && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                  <LuMail className="h-3.5 w-3.5 text-[#032881]" />
                  {profile.email}
                </span>
              )}
              {formattedBirthday && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                  <LuCake className="h-3.5 w-3.5 text-[#032881]" />
                  {formattedBirthday}
                </span>
              )}
              {profile.gender && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 capitalize">
                  <LuUser className="h-3.5 w-3.5 text-[#032881]" />
                  {profile.gender}
                </span>
              )}
              {formattedJoined && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                  <LuCalendar className="h-3.5 w-3.5 text-[#032881]" />
                  Joined {formattedJoined}
                </span>
              )}
            </div>

          </div>
        </div>

        <ProfileSectionTabs
          profileName={profile.name}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          counts={{
            posts: posts.length,
            followers: followersCount,
            following: followingCount,
            saved: savedCount,
          }}
        />
        <ProfileTabContent
          activeTab={activeTab}
          profileName={profile.name}
          posts={posts}
          isPostsLoading={isPostsLoading}
          isPostsError={isPostsError}
          onRetryPosts={() => refetchPosts()}
          followers={followers}
          following={following}
          isConnectionsLoading={isProfileFetching}
          savedCount={savedCount}
          isOwnProfile={isOwnProfile}
        />
      </div>
    </section>
  );
}
