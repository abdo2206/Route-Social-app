import axiosinstance from "../Axios/Axiosinstance";
import type { FollowSuggestionsResponse } from "../types/FollowSuggestion";

const MULTIPART_CONFIG = {
  headers: { "Content-Type": "multipart/form-data" },
} as const;

// ==================== Queries ====================
export const getMyProfile = () => axiosinstance.get("/users/profile-data");

export const getUserProfile = (userId: string | undefined) =>
  axiosinstance.get(`/users/${userId}/profile`);

export const getFollowSuggestions = (limit = 10, page = 1) =>
  axiosinstance.get<FollowSuggestionsResponse>(
    `/users/suggestions?limit=${limit}&page=${page}`,
  );

// ==================== Mutations ====================
export const updateProfileImage = (imageFile: FormData) =>
  axiosinstance.put("/users/upload-photo", imageFile, MULTIPART_CONFIG);

export const changePassword = (currentPassword: string, newPassword: string) =>
  axiosinstance.patch("/users/change-password", {
    password: currentPassword,
    newPassword,
  });

export const toggleFollowUser = (userId: string) =>
  axiosinstance.put(`/users/${userId}/follow`);
