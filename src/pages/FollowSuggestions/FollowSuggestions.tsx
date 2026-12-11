import { useEffect, useMemo, useRef } from "react";
import Skeleton from "react-loading-skeleton";
import SuggestionCard from "../../components/Cards/SuggestionCard";
import { EmptyState, ErrorState } from "../../components/shared/StateCard";
import { useFollowSuggestions } from "../../hooks/useProfile";

export default function FollowSuggestionsPage() {
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useFollowSuggestions(12);

  const suggestions = useMemo(
    () => data?.pages.flatMap((page) => page.data.suggestions) ?? [],
    [data],
  );

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) void fetchNextPage();
      },
      { rootMargin: "250px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <section className="min-h-[calc(100vh-64px)] bg-slate-50 px-3 py-5 sm:px-4 sm:py-7">
      <div className="mx-auto max-w-3xl">
        <header className="mb-5 rounded-xl border border-[#E5EAF2] bg-white p-5 sm:p-6">
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            People to follow
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Discover new people and grow your Route community.
          </p>
        </header>

        {isLoading && (
          <div className="space-y-3">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <Skeleton height={48} />
              </div>
            ))}
          </div>
        )}

        {isError && !data && (
          <ErrorState
            title="Failed to load suggestions"
            description="Something went wrong while finding people to follow."
            onRetry={() => void refetch()}
          />
        )}

        {!isLoading && !isError && suggestions.length === 0 && (
          <EmptyState
            title="No suggestions yet"
            description="Check back later to discover people to follow."
          />
        )}

        {suggestions.length > 0 && (
          <div className="space-y-3">
            {suggestions.map((suggestion) => (
              <SuggestionCard
                key={suggestion._id}
                suggestion={suggestion}
              />
            ))}
          </div>
        )}

        {isFetchNextPageError && (
          <div className="mt-4">
            <ErrorState
              title="Couldn't load more suggestions"
              description="Please retry to continue browsing."
              onRetry={() => void fetchNextPage()}
            />
          </div>
        )}

        {isFetchingNextPage && (
          <div className="mt-4 space-y-3" aria-label="Loading more suggestions">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/80 bg-white p-4"
              >
                <Skeleton height={48} />
              </div>
            ))}
          </div>
        )}

        {hasNextPage && !isFetchNextPageError && (
          <div
            ref={loadMoreRef}
            className="h-6"
            aria-label="More suggestions load as you scroll"
          />
        )}
      </div>
    </section>
  );
}
