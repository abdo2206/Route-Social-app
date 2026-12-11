import { getInitials } from "../../utils/user";

interface AvatarProps {
  src?: string | null;
  name?: string | null;
  sizeClass?: string;
  textSizeClass?: string;
  showOnline?: boolean;
  onlineDotClass?: string;
  className?: string;
}

export default function Avatar({
  src,
  name,
  sizeClass = "h-10 w-10",
  textSizeClass = "text-xs",
  showOnline = false,
  onlineDotClass = "h-2.5 w-2.5",
  className = "",
}: AvatarProps) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name || "User avatar"}
          className={`${sizeClass} rounded-full object-cover`}
        />
      ) : (
        <span
          className={`${sizeClass} ${textSizeClass} flex items-center justify-center rounded-full bg-[#032881] font-bold text-white`}
        >
          {getInitials(name)}
        </span>
      )}
      {showOnline && (
        <span
          className={`absolute bottom-0 right-0 rounded-full border-2 border-white bg-emerald-500 ${onlineDotClass}`}
        />
      )}
    </div>
  );
}
