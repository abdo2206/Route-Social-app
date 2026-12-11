import { LuArrowLeft, LuCircleAlert, LuRefreshCw } from "react-icons/lu";
import { Link } from "react-router-dom";

interface ErrorStateProps {
  title: string;
  description: string;
  onRetry?: () => void;
  backTo?: string;
  backLabel?: string;
}

export function ErrorState({
  title,
  description,
  onRetry,
  backTo,
  backLabel = "Back to Feed",
}: ErrorStateProps) {
  return (
    <div className="rounded-xl border border-rose-200 bg-white p-8 text-center">
      <span className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
        <LuCircleAlert className="h-6 w-6" />
      </span>
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        {backTo && (
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <LuArrowLeft className="h-3.5 w-3.5" />
            {backLabel}
          </Link>
        )}
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#032881] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#062F96] active:scale-95"
          >
            <LuRefreshCw className="h-3.5 w-3.5" />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-[#E5EAF2] bg-white p-10 text-center">
      <p className="text-sm font-semibold text-slate-800">{title}</p>
      <p className="mt-1 text-xs text-slate-500">{description}</p>
    </div>
  );
}
