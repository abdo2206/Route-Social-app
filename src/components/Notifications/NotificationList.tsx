import type { NotificationItem } from "../../types/Notifications";
import NotificationCard from "./NotificationCard";

interface NotificationListProps {
  notifications: NotificationItem[];
}

export default function NotificationList({
  notifications,
}: NotificationListProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5EAF2] bg-white shadow-[var(--shadow-card)]">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification._id}
          notification={notification}
        />
      ))}
    </div>
  );
}
