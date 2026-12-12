import Navbar from "../../components/Navbar/Navbar";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/login": "Sign in",
  "/signup": "Create account",
  "/profile": "My profile",
  "/bookmarks": "Saved posts",
  "/followSuggestions": "Follow suggestions",
  "/notifications": "Notifications",
};

function getPageTitle(pathname: string) {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.startsWith("/postDetails/")) return "Post details";
  if (pathname.startsWith("/userProfile/")) return "Member profile";
  return "Page not found";
}

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = `${getPageTitle(pathname)} | Route`;
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8FAFC] pt-16 pb-20 md:ml-20 md:pb-0 lg:ml-60 lg:pt-0">
        <Outlet />
      </main>
    </>
  );
}
