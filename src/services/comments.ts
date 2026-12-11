import axiosinstance from "../Axios/Axiosinstance";

const MULTIPART_CONFIG = {
  headers: { "Content-Type": "multipart/form-data" },
} as const;

// ==================== Queries ====================
export const getPostComments = (
  postId: string | undefined,
  page = 1,
  limit = 10,
) => axiosinstance.get(`/posts/${postId}/comments?page=${page}&limit=${limit}`);

export const getCommentReplies = (
  postId: string | undefined,
  commentId: string | undefined,
  page = 1,
  limit = 10,
) =>
  axiosinstance.get(
    `/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=${limit}`,
  );

export const getCommentsReplies = (
  postId: string | undefined,
  commentId: string | undefined,
  page = 1,
  limit = 10,
) => {
  return axiosinstance.get(
    `/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=${limit}`,
  );
};
// ==================== Mutations ====================
export const createComment = (postId: string | undefined, formData: FormData) =>
  axiosinstance.post(`/posts/${postId}/comments`, formData, MULTIPART_CONFIG);

export const createReply = (
  postId: string | undefined,
  commentId: string | undefined,
  formData: FormData,
) => {
  return axiosinstance.post(
    `/posts/${postId}/comments/${commentId}/replies`,
    formData,
    MULTIPART_CONFIG,
  );
};

export const updateComment = (
  postId: string | undefined,
  commentId: string | undefined,
  formData: FormData,
) => {
  return axiosinstance.put(
    `/posts/${postId}/comments/${commentId}`,
    formData,
    MULTIPART_CONFIG,
  );
};

export const deleteComment = (
  postId: string | undefined,
  commentId: string | undefined,
) => {
  return axiosinstance.delete(`/posts/${postId}/comments/${commentId}`);
};

export const toggleLikeComment = (
  postId: string | undefined,
  commentId: string | undefined,
) => {
  return axiosinstance.put(`/posts/${postId}/comments/${commentId}/like`);
};
