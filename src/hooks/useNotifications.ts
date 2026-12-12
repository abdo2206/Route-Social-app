import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getNotifications,
  getUnreadNotificationsCount,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../services/notifications";
import { TOAST_CONFIG } from "../constant/app";
import { toast } from "react-toastify";

export const useGetNotifications = (isRead: boolean) => {
  return useQuery({
    queryKey: ["notifications"],
    queryFn: () => {
      return getNotifications(isRead, 1, 10);
    },
    select: (data) => data.data.data.notifications,
  });
};

export const useGetUnreadNotificationsCount = () => {
  return useQuery({
    queryKey: ["unreadNotificationsCount"],
    queryFn: () => {
      return getUnreadNotificationsCount();
    },
    select: (data) => data.data.data.unreadCount,
  });
};

export const useMarkNotificationAsRead = (notificationId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => markNotificationAsRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadNotificationsCount"] });
      toast.success("Notification marked as read!", TOAST_CONFIG);
    },
    onError: () => {
      console.error("Failed to mark notification as read.");
      toast.error("Failed to mark notification as read.", TOAST_CONFIG);
    },
  });
};

export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => markAllNotificationsAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unreadNotificationsCount"] });
      toast.success("All notifications marked as read!", TOAST_CONFIG);
    },
    onError: () => {
      console.error("Failed to mark all notifications as read.");
      toast.error("Failed to mark all notifications as read.", TOAST_CONFIG);
    },
  });
};
