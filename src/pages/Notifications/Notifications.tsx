import { useState } from "react";
import { LuArrowLeft, LuBell, LuCheckCheck, LuRefreshCw } from "react-icons/lu";
import { Link } from "react-router-dom";
import NotificationList from "../../components/Notifications/NotificationList";
import NotificationSkeleton from "../../components/Notifications/NotificationSkeleton";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import {
  useGetNotifications,
  useGetUnreadNotificationsCount,
  useMarkAllNotificationsAsRead,
} from "../../hooks/useNotifications";
import type { NotificationItem } from "../../types/Notifications";

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState<"unread" | "read">("unread");
  const { data, isLoading, isError, isFetching, refetch } =
    useGetNotifications(true);
  const { data: unreadCount } = useGetUnreadNotificationsCount();
  const { mutate: markAllAsRead, isPending: isMarkingAll } =
    useMarkAllNotificationsAsRead();
  const notifications: NotificationItem[] = Array.isArray(data) ? data : [];
  const unreadTotal = unreadCount ? unreadCount : 0;
  const visibleNotifications = notifications.filter((notification) =>
    activeFilter === "unread" ? !notification.isRead : notification.isRead
  );

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-2xl space-y-5">
        <header className="flex items-center justify-between gap-3 rounded-xl border border-[#E5EAF2] bg-white px-4 py-3.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              to="/"
              aria-label="Back to home feed"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <LuArrowLeft aria-hidden="true" className="h-4 w-4" />
            </Link>
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#032881] text-white shadow-xs sm:inline-flex">
              <LuBell aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-slate-900 sm:text-lg">
                Notifications
              </h1>
              <p className="text-xs text-slate-500">
                Stay up to date with your community
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {!isLoading && !isError && (
              <span className="hidden rounded-full bg-[#032881]/10 px-2.5 py-1 text-xs font-semibold text-[#032881] sm:inline-flex">
                {unreadTotal} unread
              </span>
            )}
            {activeFilter === "unread" && unreadTotal > 0 && (
              <button
                type="button"
                onClick={() => markAllAsRead()}
                disabled={isMarkingAll}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#032881] disabled:cursor-not-allowed disabled:opacity-60 sm:px-3"
              >
                <LuCheckCheck aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {isMarkingAll ? "Marking..." : "Mark all read"}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              aria-label="Refresh notifications"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#032881] disabled:opacity-60 sm:w-auto sm:gap-1.5 sm:px-3"
            >
              <LuRefreshCw
                aria-hidden="true"
                className={`h-3.5 w-3.5 ${isFetching ? "animate-spin text-[#032881]" : ""}`}
              />
              <span className="hidden text-xs font-medium sm:inline">
                Refresh
              </span>
            </button>
          </div>
        </header>

        <div
          role="group"
          aria-label="Filter notifications by read status"
          className="inline-flex rounded-xl border border-[#E5EAF2] bg-white p-1"
        >
          <button
            type="button"
            aria-pressed={activeFilter === "unread"}
            onClick={() => setActiveFilter("unread")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeFilter === "unread"
                ? "bg-[#EAF0FF] text-[#032881]"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Unread
          </button>
          <button
            type="button"
            aria-pressed={activeFilter === "read"}
            onClick={() => setActiveFilter("read")}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeFilter === "read"
                ? "bg-[#EAF0FF] text-[#032881]"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Read
          </button>
        </div>

        {isLoading && <NotificationSkeleton />}

        {isError && !isLoading && (
          <ErrorState
            title="Failed to load notifications"
            description="Something went wrong while fetching your notifications."
            backTo="/"
            onRetry={() => void refetch()}
          />
        )}

        {!isLoading && !isError && visibleNotifications.length === 0 && (
          <EmptyState
            title={
              activeFilter === "unread"
                ? "You're all caught up"
                : "No read notifications yet"
            }
            description={
              activeFilter === "unread"
                ? "New likes, comments, and follows will appear here."
                : "Notifications you have read will appear here."
            }
          />
        )}

        {!isLoading && !isError && visibleNotifications.length > 0 && (
          <NotificationList notifications={visibleNotifications} />
        )}
      </div>
    </section>
  );
}
