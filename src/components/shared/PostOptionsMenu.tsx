import { useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { LuBookmark, LuEllipsis, LuPencil, LuTrash2 } from "react-icons/lu";
import { useDeletePost, useToggleBookmarkPost } from "../../hooks/usePosts";

interface PostOptionsMenuProps {
  postId: string;
  isOwner: boolean;
  isBookmarked?: boolean;
  onEdit?: () => void;
  onDeleted?: () => void;
}

export default function PostOptionsMenu({
  postId,
  isOwner,
  isBookmarked = false,
  onEdit,
  onDeleted,
}: PostOptionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState(isBookmarked);
  const menuRef = useRef<HTMLDivElement>(null);

  const { mutate: deletePost, isPending: isDeleting } = useDeletePost(postId);
  const { mutate: toggleBookmark, isPending: isBookmarking } =
    useToggleBookmarkPost(postId);

  useEffect(() => {
    setBookmarked(isBookmarked);
  }, [isBookmarked]);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleToggleBookmark = () => {
    const prev = bookmarked;
    setBookmarked(!prev);
    toggleBookmark(undefined, {
      onSuccess: () => {
        setOpen(false);
      },
      onError: () => {
        setBookmarked(prev);
      },
    });
  };

  const handleDelete = () => {
    deletePost(undefined, {
      onSuccess: () => {
        setOpen(false);
        onDeleted?.();
      },
    });
  };

  return (
    <div className="relative shrink-0" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Post options"
        className={`rounded-xl p-2 transition-colors active:scale-95 ${
          open
            ? "bg-slate-100 text-slate-800"
            : "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        }`}
      >
        <LuEllipsis className="h-5 w-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-20 mt-1.5 w-48 origin-top-right overflow-hidden rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-lg"
        >
          <button
            type="button"
            role="menuitem"
            onClick={handleToggleBookmark}
            disabled={isBookmarking || isDeleting}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors disabled:opacity-60 ${
              bookmarked
                ? "bg-[#032881]/10 text-[#032881] hover:bg-[#032881]/15"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {isBookmarking ? (
              <>
                <FaSpinner className="h-3.5 w-3.5 animate-spin" />
                <span>Updating...</span>
              </>
            ) : (
              <>
                <LuBookmark
                  className={`h-3.5 w-3.5 text-[#032881] ${
                    bookmarked ? "fill-current" : ""
                  }`}
                />
                <span>{bookmarked ? "Saved" : "Save Post"}</span>
              </>
            )}
          </button>

          {isOwner && onEdit && (
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onEdit();
              }}
              disabled={isDeleting}
              className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60"
            >
              <LuPencil className="h-3.5 w-3.5 text-[#032881]" />
              <span>Edit Post</span>
            </button>
          )}

          {isOwner && (
            <>
              <div className="my-1 h-px bg-slate-100" />
              <button
                type="button"
                role="menuitem"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <FaSpinner className="h-3.5 w-3.5 animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <LuTrash2 className="h-3.5 w-3.5" />
                    <span>Delete Post</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
