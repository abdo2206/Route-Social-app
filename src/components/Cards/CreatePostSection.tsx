import { useContext, useState } from "react";
import { LuImage } from "react-icons/lu";
import { Link } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import { getStoredUserProfile } from "../../utils/user";
import CreatePost from "../Model/CreatePost";
import Avatar from "../shared/Avatar";

export default function CreatePostSection() {
  const context = useContext(UserContext);
  const user = context?.userProfile ?? getStoredUserProfile();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Trigger Card */}
      <div className="mb-5 rounded-xl border border-[#E5EAF2] bg-white p-3.5 sm:p-4">
        <div className="flex items-center gap-3">
          <Link to="/profile" className="shrink-0">
            <Avatar
              src={user?.photo}
              name={user?.name}
              sizeClass="h-10 w-10 ring-2 ring-[#032881]/10"
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100"
          >
            What&apos;s on your mind
            {user?.name ? `, ${user.name.split(" ")[0]}` : ""}?
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Create post with photo"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#032881]/10 text-[#032881] transition-colors hover:bg-[#032881]/15 active:scale-95"
          >
            <LuImage className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Create Post Modal */}
      {isOpen && <CreatePost user={user} onClose={() => setIsOpen(false)} />}
    </>
  );
}
