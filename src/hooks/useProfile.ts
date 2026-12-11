import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import {
  changePassword,
  getFollowSuggestions,
  getMyProfile,
  getUserProfile,
  toggleFollowUser,
  updateProfileImage,
} from "../services/Profile";
import { setTokenStorage } from "../utils/storage";

// ==================== Queries ====================
export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getMyProfile,
    select: (data) => data.data.data.user,
  });
};

export const useUserProfile = (userId: string | undefined) => {
  return useQuery({
    queryKey: ["userProfile", userId],
    queryFn: () => getUserProfile(userId),
    select: (data) => data.data.data,
    enabled: !!userId,
  });
};

export const useFollowSuggestions = (limit = 10) => {
  return useInfiniteQuery({
    queryKey: ["followSuggestions", limit],
    queryFn: async ({ pageParam }) => {
      const response = await getFollowSuggestions(limit, pageParam);
      return response.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { currentPage, nextPage, numberOfPages } =
        lastPage.meta.pagination;
      return currentPage < numberOfPages && nextPage > currentPage
        ? nextPage
        : undefined;
    },
  });
};

// ==================== Mutations ====================
export const useUpdateProfileImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (imageFile: FormData) => updateProfileImage(imageFile),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      toast.success("Profile image updated successfully");
    },
    onError: () => {
      toast.error("Failed to update profile image");
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: ({
      currentPassword,
      newPassword,
    }: {
      currentPassword: string;
      newPassword: string;
    }) => changePassword(currentPassword, newPassword),
    onSuccess: (res) => {
      const newToken = res?.data?.data?.token ?? res?.data?.token;
      if (newToken) {
        setTokenStorage(newToken);
      }
      toast.success(res?.data?.message || "Password changed successfully");
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message || "Failed to change password");
    },
  });
};

export const useToggleFollowUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => toggleFollowUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["userProfile"] });
      queryClient.invalidateQueries({ queryKey: ["followSuggestions"] });
    },
    onError: () => {
      toast.error("Failed to toggle follow user");
    },
  });
};
