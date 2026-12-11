import { useEffect, useRef, useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { LuImage, LuSave, LuX } from "react-icons/lu";
import { useEditPost } from "../../hooks/usePosts";
import type { PostType } from "../../types/PostType";
import type { User } from "../../types/myProfile";
import { createPreviewUrl, revokePreviewUrl } from "../../utils/media";
import Avatar from "../shared/Avatar";

interface EditPostProps {
  post: PostType;
  user: User | null;
  onClose: () => void;
}

export default function EditPost({ post, user, onClose }: EditPostProps) {
  const [body, setBody] = useState(post.body || "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    post.image || null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { mutate: editPost, isPending } = useEditPost(post._id);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isPending) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isPending, onClose]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl !== post.image) {
        revokePreviewUrl(previewUrl);
      }
    };
  }, [previewUrl, post.image]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previousObjectUrl = previewUrl !== post.image ? previewUrl : null;
    setImageFile(file);
    setPreviewUrl(createPreviewUrl(file, previousObjectUrl));
  };

  const handleRemoveImage = () => {
    if (previewUrl && previewUrl !== post.image) {
      revokePreviewUrl(previewUrl);
    }
    setImageFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = () => {
    if (isPending) return;
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim() && !previewUrl) return;

    const formData = new FormData();
    if (body.trim()) {
      formData.append("body", body.trim());
    }
    if (imageFile) {
      formData.append("image", imageFile);
    }

    editPost(formData, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit post"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[#E5EAF2] bg-white shadow-lg"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">Edit Post</h2>
          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-700 disabled:opacity-50"
          >
            <LuX className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5">
          {/* Author */}
          <div className="mb-4 flex items-center gap-3">
            <Avatar
              src={user?.photo ?? post.user.photo}
              name={user?.name ?? post.user.name}
              sizeClass="h-10 w-10 ring-2 ring-[#032881]/10"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {user?.name ?? post.user.name}
              </p>
              <p className="text-xs text-slate-400">
                @{user?.username ?? post.user.username}
              </p>
            </div>
          </div>

          {/* Body Textarea */}
          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Update your post..."
            disabled={isPending}
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-[#032881] focus:bg-white focus:ring-2 focus:ring-[#032881]/15 disabled:opacity-60"
          />

          {/* Image Preview */}
          {previewUrl && (
            <div className="relative mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={previewUrl}
                alt="Post preview"
                className="max-h-64 w-full object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                disabled={isPending}
                aria-label="Remove image"
                className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-xs transition-colors hover:bg-black/80"
              >
                <LuX className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />

          {/* Footer Actions */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isPending}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 disabled:opacity-50"
            >
              <LuImage className="h-4 w-4 text-[#032881]" />
              <span>{previewUrl ? "Change Photo" : "Add Photo"}</span>
            </button>

            <button
              type="submit"
              disabled={isPending || (!body.trim() && !previewUrl)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#032881] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#062F96] active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <FaSpinner className="h-3.5 w-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <LuSave className="h-3.5 w-3.5" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
