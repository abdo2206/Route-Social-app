import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export function formatTimeAgo(dateString: string) {
  const date = dayjs(dateString);
  if (!date.isValid()) return dateString;
  return date.fromNow();
}

export function formatFullDate(dateString: string) {
  const date = dayjs(dateString);
  if (!date.isValid()) return dateString;
  return date.format("MMM D, YYYY • h:mm A");
}

export function formatProfileDates(profile: {
  dateOfBirth?: string | null;
  createdAt?: string | null;
}) {
  return {
    formattedBirthday: profile.dateOfBirth
      ? dayjs(profile.dateOfBirth).format("MMM D, YYYY")
      : null,
    formattedJoined: profile.createdAt
      ? dayjs(profile.createdAt).format("MMM YYYY")
      : null,
  };
}