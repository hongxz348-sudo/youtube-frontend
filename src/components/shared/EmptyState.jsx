import { SearchX } from "lucide-react"
import { Button } from "@/components/ui/button"

const EmptyState = () => {
  return (
    <section
      aria-labelledby="empty-state-title"
      className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6 py-16 text-center"
    >
      <div className="flex max-w-md flex-col items-center">
        <div className="relative mb-7">
          <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl" aria-hidden="true" />
          <div className="relative flex size-20 items-center justify-center rounded-2xl border border-line bg-surface shadow-sm">
            <SearchX className="size-9 text-ink-soft" strokeWidth={1.75} aria-hidden="true" />
          </div>
        </div>

        <h2 id="empty-state-title" className="text-xl font-medium tracking-tight text-ink-soft">
          No videos found
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          Try another search.
        </p>

        <Button variant="outline" size="lg" className="mt-7 rounded-full px-6">
          Clear search
        </Button>
      </div>
    </section>
  )
}

export default EmptyState
