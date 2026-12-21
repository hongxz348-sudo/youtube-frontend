export const HomeSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 pt-4 min-[540px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-video rounded-xl bg-surface-strong ring-1 ring-line/70" />
          <div className="flex gap-3 px-1 pt-3">
            <div className="h-10 w-10 shrink-0 rounded-full bg-surface-strong" />
            <div className="min-w-0 flex-1">
              <div className="h-4 w-11/12 rounded bg-surface-strong" />
              <div className="mt-1 h-4 w-9/12 rounded bg-surface-strong" />
              <div className="mt-1.5 h-4 w-1/3 rounded bg-surface-strong" />
              <div className="mt-0.5 h-4 w-1/4 rounded bg-surface-strong" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
