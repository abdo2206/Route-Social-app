import { useContext, useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import {
  LuArrowLeft,
  LuBookmark,
  LuCake,
  LuCalendar,
  LuCamera,
  LuFileText,
  LuLock,
  LuMail,
  LuRefreshCw,
  LuUser,
  LuUsers,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import ChangePassword from "../../components/Model/ChangePassword";
import CreatePostSection from "../../components/Cards/CreatePostSection";
import PostCard from "../../components/Cards/PostCard";
import Avatar from "../../components/shared/Avatar";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import PostCardSkeleton from "../../components/skeletonLoading/PostCardSkeleton";
import ProfileSkeleton from "../../components/skeletonLoading/ProfileSkeleton";
import { UserContext } from "../../context/userContext";
import { useUserPosts } from "../../hooks/usePosts";
import { useProfile, useUpdateProfileImage } from "../../hooks/useProfile";
import type { PostType } from "../../types/PostType";
import type { UserProfile } from "../../types/myProfile";
import { formatProfileDates } from "../../utils/date";
import { setUserProfileStorage } from "../../utils/storage";

export default function Profile() {
  const context = useContext(UserContext);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const {
    data: profileData,
    isLoading: isProfileLoading,
    isError: isProfileError,
    refetch: refetchProfile,
  } = useProfile();

  const profile = profileData as UserProfile | undefined;
  const setUserProfile = context?.setUserProfile;

  useEffect(() => {
    if (profile) {
      setUserProfileStorage(profile);
      setUserProfile?.(profile);
    }
  }, [profile, setUserProfile]);

  const { mutate: updateProfileImage, isPending: isUpdatingImage } =
    useUpdateProfileImage();

  const {
    data: postsData,
    isLoading: isPostsLoading,
    isError: isPostsError,
    isFetching: isPostsFetching,
    refetch: refetchPosts,
  } = useUserPosts(profile?._id);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    updateProfileImage(formData, {
      onSuccess: (res) => {
        const updatedPhoto =
          res?.data?.data?.user?.photo ?? res?.data?.data?.photo;
        if (updatedPhoto && profile) {
          const updatedUser = { ...profile, photo: updatedPhoto };
          context?.setUserProfile(updatedUser);
          setUserProfileStorage(updatedUser);
        }
      },
    });

    e.target.value = "";
  };

  const posts: PostType[] = Array.isArray(postsData) ? postsData : [];

  if (isProfileLoading) return <ProfileSkeleton />;

  if (isProfileError || !profile) {
    return (
      <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-8 sm:px-4">
        <div className="mx-auto max-w-2xl">
          <ErrorState
            title="Could not load profile"
            description="Something went wrong while fetching your profile details."
            backTo="/"
            onRetry={() => refetchProfile()}
          />
        </div>
      </section>
    );
  }

  const { formattedBirthday, formattedJoined } = formatProfileDates(profile);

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
              <div className="relative rounded-full bg-white p-1 shadow-md">
                <Avatar
                  src={profile.photo}
                  name={profile.name}
                  sizeClass={`h-20 w-20 sm:h-24 sm:w-24 transition-opacity ${
                    isUpdatingImage ? "opacity-60" : ""
                  }`}
                  textSizeClass="text-xl"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfileImageChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUpdatingImage}
                  aria-label="Update profile image"
                  title="Update profile image"
                  className="absolute bottom-0.5 right-0.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#032881] text-white shadow-sm transition-all hover:bg-[#062F96] active:scale-95 disabled:opacity-60"
                >
                  {isUpdatingImage ? (
                    <FaSpinner className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <LuCamera className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowChangePassword(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-95"
                >
                  <LuLock className="h-3.5 w-3.5 text-[#032881]" />
                  Change Password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    refetchProfile();
                    refetchPosts();
                  }}
                  disabled={isPostsFetching}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-95 disabled:opacity-60"
                >
                  <LuRefreshCw
                    className={`h-3.5 w-3.5 ${
                      isPostsFetching ? "animate-spin text-[#032881]" : ""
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

            {/* Stats Grid */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-50/90 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {posts.length}
                </p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs text-slate-500">
                  <LuFileText className="h-3.5 w-3.5 text-[#032881]" />
                  Posts
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {profile.followersCount ?? 0}
                </p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs text-slate-500">
                  <LuUsers className="h-3.5 w-3.5 text-[#032881]" />
                  Followers
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {profile.followingCount ?? 0}
                </p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs text-slate-500">
                  <LuUsers className="h-3.5 w-3.5 text-[#032881]" />
                  Following
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">
                  {profile.bookmarksCount ?? 0}
                </p>
                <p className="mt-0.5 flex items-center justify-center gap-1 text-xs text-slate-500">
                  <LuBookmark className="h-3.5 w-3.5 text-[#032881]" />
                  Saved
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Create Post */}
        <CreatePostSection />

        {/* My Posts Header */}
        <div className="flex items-center justify-between rounded-xl border border-[#E5EAF2] bg-white px-4 py-3.5 sm:px-5">
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">
            My Posts
          </h2>
          {!isPostsLoading && !isPostsError && (
            <span className="rounded-full bg-[#032881]/10 px-2.5 py-0.5 text-xs font-semibold text-[#032881]">
              {posts.length} posts
            </span>
          )}
        </div>

        {/* Posts Loading */}
        {isPostsLoading && <PostCardSkeleton count={3} />}

        {/* Posts Error */}
        {isPostsError && !isPostsLoading && (
          <ErrorState
            title="Failed to load your posts"
            description="Something went wrong while fetching your posts."
            onRetry={() => refetchPosts()}
          />
        )}

        {/* Posts Empty */}
        {!isPostsLoading && !isPostsError && posts.length === 0 && (
          <EmptyState
            title="No posts yet"
            description="Posts you create will appear here."
          />
        )}

        {/* Posts List */}
        {!isPostsLoading && !isPostsError && posts.length > 0 && (
          <div className="space-y-4">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </div>

      {showChangePassword && (
        <ChangePassword onClose={() => setShowChangePassword(false)} />
      )}
    </section>
  );
}
