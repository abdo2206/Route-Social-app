import { createContext, useState, type Dispatch, type SetStateAction } from "react";
import { getTokenStorage } from "../utils/storage";
import type { User } from "../types/myProfile";

export const UserContext = createContext<{
  token: string | null;
  setToken: Dispatch<SetStateAction<string | null>>;
  userProfile: User | null;
  setUserProfile: Dispatch<SetStateAction<User | null>>;
} | null>(null);

export default function UserContextProvider({ children } : { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(getTokenStorage() || null);
  const [userProfile, setUserProfile] = useState<User | null>(null);
  
  return (
    <UserContext.Provider value={{ token, setToken, userProfile, setUserProfile }}>
      {children}
    </UserContext.Provider>
  );
}
