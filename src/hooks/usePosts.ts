import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  createPost,
  deletePost,
  editPost,
  getHomeFeedPosts,
  getPostDetails,
  getPosts,
  getUserBookmarkedPosts,
  getUserPosts,
  reSharePost,
  toggleBookmarkPost,
  toggleLikePost,
} from "../services/posts";

const STALE_TIME = 1000 * 8;

// ==================== Queries ====================
export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: getPosts,
    select: (data) => data.data.data.posts,
    staleTime: STALE_TIME,
  });
}

export function useHomeFeedPosts(limit: number) {
  return useQuery({
    queryKey: ["homeFeedPosts", limit],
    queryFn: () => getHomeFeedPosts(limit),
    select: (data) => data.data.data.posts,
    staleTime: STALE_TIME,
  });
}

export function usePostDetails(postId: string | undefined) {
  return useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostDetails(postId),
    select: (data) => data.data.data.post,
    staleTime: STALE_TIME,
  });
}

export const useUserPosts = (userId: string | undefined) => {
  return useQuery({
    queryKey: ["userPosts", userId],
    queryFn: () => getUserPosts(userId),
    select: (data) => data.data.data.posts,
    staleTime: STALE_TIME,
    enabled: !!userId,
  });
};

export const useUserBookmarkedPosts = () => {
  return useQuery({
    queryKey: ["userBookmarkedPosts"],
    queryFn: getUserBookmarkedPosts,
    select: (data) => data.data.data.bookmarks,
    staleTime: STALE_TIME,
  });
};

// ==================== Mutations ====================
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => createPost(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Post created successfully");
    },
    onError: () => {
      toast.error("Failed to create post");
    },
  });
};

export const useEditPost = (postId: string | undefined) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData: FormData) => editPost(postId, formData),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success(res?.data?.message || "Post updated successfully");
    },
    onError: () => {
      toast.error("Failed to update post");
    },
  });
};

export const useDeletePost = (postId: string | undefined) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deletePost(postId),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userBookmarkedPosts"] });
      toast.success(res?.data?.message || "Post deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete post");
    },
  });
};

export const useToggleLikePost = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => toggleLikePost(postId),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["homeFeedPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userBookmarkedPosts"] });
      toast.success(res?.data?.message || "Post like updated");
    },
    onError: () => {
      toast.error("Failed to update like");
    },
  });
};

export const useToggleBookmarkPost = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => toggleBookmarkPost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      queryClient.invalidateQueries({ queryKey: ["userBookmarkedPosts"] });
      toast.success("Bookmark updated");
    },
    onError: () => {
      toast.error("Failed to update bookmark");
    },
  });
};

export const useReSharePost = (postId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: string) => reSharePost(postId, body),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success(res?.data?.message || "Post reshared successfully");
    },
    onError: () => {
      toast.error("Failed to reshare post");
    },
  });
};
