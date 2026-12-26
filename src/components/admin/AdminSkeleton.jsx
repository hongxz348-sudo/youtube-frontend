export function TableSkeleton({ rows = 5, withThumbnail = false }) {
  return (
    <div className="divide-y divide-line">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 p-4 sm:px-6"
        >
          <div
            className={`shrink-0 animate-pulse bg-surface-strong ${
              withThumbnail
                ? "h-20 w-full rounded-xl sm:w-32"
                : "size-11 rounded-full"
            }`}
          />
          <div className="min-w-0 flex-1">
            <div className="h-4 w-40 animate-pulse rounded bg-surface-strong" />
            <div className="mt-2 h-3 w-56 max-w-full animate-pulse rounded bg-surface-strong" />
            <div className="mt-3 h-3 w-28 animate-pulse rounded bg-surface-strong" />
          </div>
          <div className="hidden h-8 w-28 animate-pulse rounded-lg bg-surface-strong sm:block" />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="mt-6">
      <div className="h-32 w-full animate-pulse rounded-xl bg-surface-strong" />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="rounded-xl bg-base p-4">
            <div className="h-3 w-20 animate-pulse rounded bg-surface-strong" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-surface-strong" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function OverviewSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="h-8 w-48 animate-pulse rounded bg-surface-strong" />
      <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-surface-strong" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl bg-surface-strong"
          />
        ))}
      </div>
      <div className="mt-6 h-96 animate-pulse rounded-2xl bg-surface-strong" />
      <div className="mt-6 grid gap-6">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="h-56 animate-pulse rounded-2xl bg-surface-strong"
          />
        ))}
      </div>
    </div>
  );
}
