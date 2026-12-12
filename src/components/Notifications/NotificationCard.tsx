import {
  LuBell,
  LuHeart,
  LuMessageCircle,
  LuRepeat2,
  LuUserPlus,
} from "react-icons/lu";
import { Link } from "react-router-dom";
import { useMarkNotificationAsRead } from "../../hooks/useNotifications";
import type { NotificationItem } from "../../types/Notifications";
import { formatFullDate, formatTimeAgo } from "../../utils/date";
import Avatar from "../shared/Avatar";

interface NotificationCardProps {
  notification: NotificationItem;
}

function getNotificationMessage(type: string) {
  const normalizedType = type.toLowerCase();

  if (normalizedType.includes("like")) return "liked your post";
  if (normalizedType.includes("comment")) return "commented on your post";
  if (normalizedType.includes("share")) return "shared your post";
  if (normalizedType.includes("follow")) return "started following you";

  return "sent you a notification";
}

function getNotificationIcon(type: string) {
  const normalizedType = type.toLowerCase();
  const iconClassName = "h-4 w-4";

  if (normalizedType.includes("like")) {
    return <LuHeart aria-hidden="true" className={iconClassName} />;
  }
  if (normalizedType.includes("comment")) {
    return <LuMessageCircle aria-hidden="true" className={iconClassName} />;
  }
  if (normalizedType.includes("share")) {
    return <LuRepeat2 aria-hidden="true" className={iconClassName} />;
  }
  if (normalizedType.includes("follow")) {
    return <LuUserPlus aria-hidden="true" className={iconClassName} />;
  }

  return <LuBell aria-hidden="true" className={iconClassName} />;
}

function getNotificationLink(notification: NotificationItem) {
  const entityType = notification.entityType.toLowerCase();

  if (
    entityType.includes("post") ||
    entityType.includes("comment")
  ) {
    return `/postDetails/${notification.entityId}`;
  }

  return `/userProfile/${notification.actor._id}`;
}

export default function NotificationCard({
  notification,
}: NotificationCardProps) {
  const { mutate: markAsRead, isPending } = useMarkNotificationAsRead(
    notification._id,
  );
  const preview =
    notification.entity.topComment?.content ?? notification.entity.body;

  return (
    <article
      className={`flex gap-3 border-b border-[#E5EAF2] px-4 py-4 transition-colors last:border-b-0 sm:gap-4 sm:px-5 ${
        notification.isRead ? "bg-white" : "bg-[#F5F8FF]"
      }`}
    >
      <Link
        to={`/userProfile/${notification.actor._id}`}
        aria-label={`View ${notification.actor.name}'s profile`}
        className="shrink-0 self-start"
      >
        <Avatar
          src={notification.actor.photo}
          name={notification.actor.name}
          sizeClass="h-10 w-10 ring-1 ring-slate-200 sm:h-11 sm:w-11"
        />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="break-words text-sm leading-6 text-slate-700">
              <Link
                to={`/userProfile/${notification.actor._id}`}
                className="font-semibold text-slate-900 hover:text-[#032881]"
              >
                {notification.actor.name}
              </Link>{" "}
              {getNotificationMessage(notification.type)}
            </p>
            <time
              dateTime={notification.createdAt}
              title={formatFullDate(notification.createdAt)}
              className="mt-1 block text-xs text-slate-500"
            >
              {formatTimeAgo(notification.createdAt)}
            </time>
          </div>

          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              notification.isRead
                ? "bg-slate-100 text-slate-500"
                : "bg-[#EAF0FF] text-[#032881]"
            }`}
          >
            {getNotificationIcon(notification.type)}
          </span>
        </div>

        {preview && (
          <p className="mt-2 line-clamp-2 break-words rounded-lg bg-white/80 px-3 py-2 text-xs leading-relaxed text-slate-600 ring-1 ring-slate-200/70">
            {preview}
          </p>
        )}

        <div className="mt-3 flex items-center gap-3">
          <Link
            to={getNotificationLink(notification)}
            className="inline-flex items-center rounded-lg bg-[#032881] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#062F96]"
          >
            View update
          </Link>
          {!notification.isRead && (
            <button
              type="button"
              onClick={() => markAsRead()}
              disabled={isPending}
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-white hover:text-[#032881] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Marking..." : "Mark as read"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
