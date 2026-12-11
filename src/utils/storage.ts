import type { User } from "../types/myProfile";

export const getTokenStorage = () => localStorage.getItem("token");
export const setTokenStorage = (token: string) => localStorage.setItem("token", token);
export const removeTokenStorage = () => localStorage.removeItem("token");

export const getUserProfileStorage = () => localStorage.getItem("userProfile");
export const setUserProfileStorage = (profile: User) => localStorage.setItem("userProfile", JSON.stringify(profile));
export const removeUserProfileStorage = () => localStorage.removeItem("userProfile");