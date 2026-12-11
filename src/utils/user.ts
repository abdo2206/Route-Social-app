import type { User } from "../types/myProfile";
import { getUserProfileStorage } from "./storage";

export function getInitials(name?: string | null): string {
  return (
    name
      ?.split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "R"
  );
}

export function getStoredUserProfile(): User | null {
  try {
    const raw = getUserProfileStorage();
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}
