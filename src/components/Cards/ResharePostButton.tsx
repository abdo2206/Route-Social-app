import { useEffect, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { LuRepeat2, LuX } from "react-icons/lu";
import { useReSharePost } from "../../hooks/usePosts";

interface ResharePostButtonProps {
  postId: string;
  className: string;
}

export default function ResharePostButton({
  postId,
  className,
}: ResharePostButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const { mutate: resharePost, isPending } = useReSharePost(postId);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isPending) setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isPending]);

  const handleClose = () => {
    if (!isPending) setIsOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resharePost(message.trim(), {
      onSuccess: () => {
        setMessage("");
        setIsOpen(false);
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        disabled={isPending}
        aria-haspopup="dialog"
        className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
      >
        <LuRepeat2 aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>Re-share</span>
      </button>

      {isOpen &&
        createPortal(
          <div
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) handleClose();
            }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/40 p-4"
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="reshare-title"
              className="w-full max-w-md overflow-hidden rounded-xl border border-[#E5EAF2] bg-white"
            >
              <header className="flex items-start justify-between gap-4 border-b border-[#E5EAF2] px-5 py-4">
                <div>
                  <h2
                    id="reshare-title"
                    className="text-base font-semibold text-[#172033]"
                  >
                    Re-share post
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Add a message before sharing it with your followers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isPending}
                  aria-label="Close re-share dialog"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 disabled:opacity-50"
                >
                  <LuX className="h-4 w-4" />
                </button>
              </header>

              <form onSubmit={handleSubmit} className="p-5">
                <label
                  htmlFor={`reshare-message-${postId}`}
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Message <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  id={`reshare-message-${postId}`}
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  disabled={isPending}
                  placeholder="Add your thoughts..."
                  className="w-full resize-none rounded-lg border border-[#E5EAF2] bg-white p-3 text-sm text-[#172033] outline-none transition-colors placeholder:text-slate-400 focus:border-[#032881] focus:ring-2 focus:ring-[#032881]/10 disabled:opacity-60"
                />

                <footer className="mt-4 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    disabled={isPending}
                    className="rounded-lg border border-[#E5EAF2] px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="inline-flex min-w-28 items-center justify-center gap-2 rounded-lg bg-[#032881] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#062F96] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <LuRepeat2 className="h-4 w-4" />
                    {isPending ? "Sharing..." : "Re-share"}
                  </button>
                </footer>
              </form>
            </section>
          </div>,
          document.body,
        )}
    </>
  );
}
