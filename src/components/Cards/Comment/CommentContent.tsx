import { useState } from "react";
import { LuMaximize2 } from "react-icons/lu";
import type { TopComment } from "../../../types/PostType";
import ImageLightbox from "../../shared/ImageLightbox";

interface CommentContentProps {
  comment: TopComment;
  compact: boolean;
}

export default function CommentContent({
  comment,
  compact,
}: CommentContentProps) {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <>
      {comment.content && (
        <p
          className={`mt-1 break-words leading-relaxed text-slate-700 ${
            compact ? "text-xs sm:text-[13px]" : "text-xs sm:text-sm"
          }`}
        >
          {comment.content}
        </p>
      )}

      {comment.image && (
        <div className="mt-2 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100">
          <button
            type="button"
            onClick={() => setLightboxImage(comment.image ?? null)}
            aria-label="Open image"
            className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-100 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-[#032881]/40"
          >
            <img
              src={comment.image}
              alt="Comment attachment"
              className={`w-full object-cover ${compact ? "max-h-40" : "max-h-60"}`}
            />
            <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
              <LuMaximize2 className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      <ImageLightbox
        src={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </>
  );
}
