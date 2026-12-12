import { LuArrowLeft, LuCompass } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12 md:min-h-screen">
      <div className="w-full max-w-lg text-center">
        <div className="relative mx-auto mb-7 flex h-36 w-36 items-center justify-center rounded-full bg-[#EAF0FF]">
          <div className="absolute inset-3 rounded-full border border-dashed border-[#032881]/20" />
          <span className="text-5xl font-bold tracking-tight text-[#032881]">
            404
          </span>
          <span className="absolute -right-1 top-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#032881] shadow-md ring-1 ring-slate-200/70">
            <LuCompass className="h-5 w-5" />
          </span>
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#032881]">
          Page not found
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Looks like you took a wrong turn
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
          The page you’re looking for doesn’t exist or may have moved. Let’s get
          you back to your feed.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#032881] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#062F96]"
        >
          <LuArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
