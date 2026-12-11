import type { IconType } from "react-icons";
import { LuBookmark, LuFileText, LuUsers } from "react-icons/lu";

export type ProfileTab = "posts" | "followers" | "following" | "saved";

interface ProfileSectionTabsProps {
  profileName: string;
  activeTab: ProfileTab;
  counts: Record<ProfileTab, number>;
  onTabChange: (tab: ProfileTab) => void;
}

const tabs: { id: ProfileTab; label: string; icon: IconType }[] = [
  { id: "posts", label: "Posts", icon: LuFileText },
  { id: "followers", label: "Followers", icon: LuUsers },
  { id: "following", label: "Following", icon: LuUsers },
  { id: "saved", label: "Saved", icon: LuBookmark },
];

export default function ProfileSectionTabs({
  profileName,
  activeTab,
  counts,
  onTabChange,
}: ProfileSectionTabsProps) {
  return (
    <div
      role="tablist"
      aria-label={`${profileName}'s profile sections`}
      className="grid grid-cols-2 gap-2 sm:grid-cols-4"
    >
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`profile-tab-${id}`}
          type="button"
          role="tab"
          aria-selected={activeTab === id}
          aria-controls="profile-tab-content"
          onClick={() => onTabChange(id)}
          className={`rounded-xl border p-3 text-center transition-colors ${
            activeTab === id
              ? "border-[#032881]/20 bg-[#EAF0FF] text-[#032881]"
              : "border-[#E5EAF2] bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <span className="block text-lg font-bold">{counts[id]}</span>
          <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium">
            <Icon className="h-3.5 w-3.5" />
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}
