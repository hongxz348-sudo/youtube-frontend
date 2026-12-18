import React from 'react'

export const HomeSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 pt-4 min-[540px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-video rounded-xl bg-surface-strong" />
          <div className="flex gap-3 pt-3">
            <div className="h-9 w-9 shrink-0 rounded-full bg-surface-strong" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-11/12 rounded bg-surface-strong" />
              <div className="h-3 w-1/3 rounded bg-surface-strong" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
