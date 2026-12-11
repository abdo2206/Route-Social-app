import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  createComment,
  createReply,
  deleteComment,
  getCommentReplies,
  getPostComments,
  toggleLikeComment,
  updateComment,
} from "../services/comments";

const STALE_TIME = 1000 * 8;

// ==================== Queries ====================
export const usePostComments = (
  postId: string | undefined,
  page?: number,
  limit?: number,
) => {
  return useQuery({
    queryKey: ["postComments", postId, page, limit],
    queryFn: () => getPostComments(postId, page, limit),
    select: (data) => data.data.data.comments,
    staleTime: STALE_TIME,
    enabled: !!postId,
  });
};

export const useCommentReplies = (
  postId: string | undefined,
  commentId: string | undefined,
  page?: number,
  limit?: number,
) => {
  return useQuery({
    queryKey: ["commentReplies", postId, commentId, page, limit],
    queryFn: () => getCommentReplies(postId, commentId, page, limit),
    select: (data) => data.data.data.replies,
    staleTime: STALE_TIME,
    enabled: !!postId && !!commentId,
  });
};
// ==================== Mutations ====================
export const useAddComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      formData,
    }: {
      postId: string | undefined;
      formData: FormData;
    }) => createComment(postId, formData),
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment added successfully");
    },
    onError: () => {
      toast.error("Failed to add comment");
    },
  });
};

export const useAddReply = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
      formData,
    }: {
      postId: string | undefined;
      commentId: string | undefined;
      formData: FormData;
    }) => createReply(postId, commentId, formData),
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({
        queryKey: ["commentReplies", postId],
      });
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Reply added successfully");
    },
    onError: () => {
      toast.error("Failed to add reply");
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
      formData,
    }: {
      postId: string | undefined;
      commentId: string | undefined;
      formData: FormData;
    }) => updateComment(postId, commentId, formData),
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({
        queryKey: ["commentReplies", postId],
      });
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment updated successfully");
    },
    onError: () => {
      toast.error("Failed to update comment");
    },
  });
}

export const useDeleteComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
    }: {
      postId: string | undefined;
      commentId: string | undefined;
    }) => deleteComment(postId, commentId),
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({
        queryKey: ["commentReplies", postId],
      });
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
      toast.success("Comment deleted successfully");
    },
    onError: () => {
      toast.error("Failed to delete comment");
    },
  });
}

export const useToggleLikeComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      postId,
      commentId,
    }: {
      postId: string | undefined;
      commentId: string | undefined;
    }) => toggleLikeComment(postId, commentId),
    onSuccess: (_, { postId }) => {
      queryClient.invalidateQueries({
        queryKey: ["commentReplies", postId],
      });
      queryClient.invalidateQueries({ queryKey: ["postComments", postId] });
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["userPosts"] });
    },
    onError: () => {
      toast.error("Failed to toggle like on comment");
    },
  });
}
