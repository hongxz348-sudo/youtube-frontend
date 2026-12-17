import { useEffect, useMemo, useState } from "react"
import { useOutletContext } from "react-router-dom"
import CategoryChips from "@/components/home/CategoryChips"
import VideoCard from "@/components/home/VideoCard"
import { Button } from "@/components/ui/button"
import { fetchCategories, fetchVideos } from "@/services/videoService"

function Skeleton() {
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

export default function Home() {
  const { query, clearQuery } = useOutletContext()
  const [allVideos, setAllVideos] = useState([])
  const [categories, setCategories] = useState(["All"])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState("All")

  useEffect(() => {
    let alive = true
    Promise.all([fetchVideos(), fetchCategories()])
      .then(([vids, cats]) => {
        if (!alive) return
        setAllVideos(vids)
        setCategories(cats)
      })
      .finally(() => {
        if (alive) setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allVideos.filter((v) => {
      const matchCat = category === "All" || v.category === category
      const matchQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.channel.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [allVideos, category, query])

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-6">
      <div className="sticky top-16 z-30 bg-base/90 backdrop-blur border-b border-line/50">
        <CategoryChips categories={categories} active={category} onChange={setCategory} />
      </div>

      {loading ? (
        <Skeleton />
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-base text-ink-soft">No videos found</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setCategory("All")
              clearQuery()
            }}
          >
            Clear search
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 pt-4 min-[540px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}
    </div>
  )
}
