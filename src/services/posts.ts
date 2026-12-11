import axiosinstance from "../Axios/Axiosinstance";

const MULTIPART_CONFIG = {
  headers: { "Content-Type": "multipart/form-data" },
} as const;

// ==================== Queries ====================
export const getPosts = () => axiosinstance.get("/posts");

export const getPostDetails = (postId: string | undefined) =>
  axiosinstance.get(`/posts/${postId}`);

export const getUserPosts = (userId: string | undefined) =>
  axiosinstance.get(`/users/${userId}/posts`);

export const getUserBookmarkedPosts = () =>
  axiosinstance.get("/users/bookmarks");

export const getHomeFeedPosts = (limit: number) =>
  axiosinstance.get(`/posts/feed?only=following&limit=${limit}`);
// ==================== Mutations ====================
export const createPost = (formData: FormData) =>
  axiosinstance.post("/posts", formData, MULTIPART_CONFIG);

export const editPost = (postId: string | undefined, formData: FormData) =>
  axiosinstance.put(`/posts/${postId}`, formData, MULTIPART_CONFIG);

export const deletePost = (postId: string | undefined) =>
  axiosinstance.delete(`/posts/${postId}`);

export const toggleLikePost = (postId: string) =>
  axiosinstance.put(`/posts/${postId}/like`);

export const toggleBookmarkPost = (postId: string) =>
  axiosinstance.put(`/posts/${postId}/bookmark`);

export const reSharePost = (postId: string, body: string) =>
  axiosinstance.post(
    `/posts/${postId}/share`,
    { body: body },
    {
      headers: { "Content-Type": "application/json" },
    },
  );
