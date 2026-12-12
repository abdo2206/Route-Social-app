import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/layout/layout";
import LoginPage from "./pages/login/login";
import { ToastContainer } from "react-toastify";
import UserContextProvider from "./context/userContext";
import SignupPage from "./pages/signup/signup";
import HomePage from "./pages/Home/Home";
import ProtectedPages from "./components/ProtectedRoutes/ProtectedPages";
import ProtectedAuth from "./components/ProtectedRoutes/ProtectedAuth";
import PostDetailsPage from "./pages/PostDetails/PostDetails";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Profile from "./pages/Profile/Profile";
import UserProfile from "./pages/userProfile/userProfile";
import { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { SKELETON_THEME } from "./constant/app";
import BookMarksPage from "./pages/bookmarks/BookMarks";
import FollowSuggestionsPage from "./pages/FollowSuggestions/FollowSuggestions";
import NotificationsPage from "./pages/Notifications/Notifications";
import NotFoundPage from "./pages/NotFound/NotFound";

const qurey = new QueryClient();
const router = createBrowserRouter([
  // Define your routes here
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedPages>
            <HomePage />
          </ProtectedPages>
        ),
      },
      {
        path: "/postDetails/:postId",
        element: (
          <ProtectedPages>
            <PostDetailsPage />
          </ProtectedPages>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedPages>
            <Profile />
          </ProtectedPages>
        ),
      },
      {
        path: "/bookmarks",
        element: (
          <ProtectedPages>
            <BookMarksPage />
          </ProtectedPages>
        ),
      },
      {
        path: "/followSuggestions",
        element: (
          <ProtectedPages>
            <FollowSuggestionsPage />
          </ProtectedPages>
        ),
      },
      {
        path: "/notifications",
        element: (
          <ProtectedPages>
            <NotificationsPage />
          </ProtectedPages>
        ),
      },
      {
        path: "/userProfile/:userId",
        element: (
          <ProtectedPages>
            <UserProfile />
          </ProtectedPages>
        ),
      },
      {
        path: "/login",
        element: (
          <ProtectedAuth>
            <LoginPage />
          </ProtectedAuth>
        ),
      },
      {
        path: "/signup",
        element: (
          <ProtectedAuth>
            <SignupPage />
          </ProtectedAuth>
        ),
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

export default function App() {
  return (
    <SkeletonTheme {...SKELETON_THEME}>
      <QueryClientProvider client={qurey}>
        <UserContextProvider>
          <RouterProvider router={router} />
          <ToastContainer />;
        </UserContextProvider>
      </QueryClientProvider>
    </SkeletonTheme>
  );
}
