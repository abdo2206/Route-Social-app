import axiosinstance from "../Axios/Axiosinstance";

export const getNotifications = (
  unread: boolean | undefined,
  page: number,
  limit: number,
) => {
  return axiosinstance.get("/notifications", {
    params: {
      ...(unread === undefined ? { unread: false } : { unread }),
      page,
      limit,
    },
  });
};

export const getUnreadNotificationsCount = () => {
  return axiosinstance.get("/notifications/unread-count");
};

export const markNotificationAsRead = (notificationId: string) => {
  return axiosinstance.patch(`/notifications/${notificationId}/read`);
};

export const markAllNotificationsAsRead = () => {
  return axiosinstance.patch("/notifications/read-all");
};
