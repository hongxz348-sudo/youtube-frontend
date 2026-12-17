import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronDown, Settings2, ThumbsDown, ThumbsUp } from "lucide-react"
import { useParams } from "react-router-dom"
import UpNextCard from "@/components/watch/UpNextCard"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { QUALITIES, fetchVideoById, fetchVideos, getVideoSrc } from "@/services/videoService"
import { cn } from "@/lib/utils"

function qualityLabel(q) {
  if (q === "auto") return "Auto"
  return q === "1080" ? "1080p HD" : `${q}p`
}

export default function Watch() {
  const { id } = useParams()
  const [video, setVideo] = useState(null)
  const [allVideos, setAllVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [subscribed, setSubscribed] = useState(false)
  const [liked, setLiked] = useState(false)
  const [disliked, setDisliked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [quality, setQuality] = useState("auto")

  const playerRef = useRef(null)
  const pendingTimeRef = useRef(null)

  useEffect(() => {
    let alive = true
    Promise.all([fetchVideoById(id), fetchVideos()]).then(([current, all]) => {
      if (!alive) return
      setVideo(current)
      setAllVideos(all)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [id])

  const upNext = useMemo(() => {
    if (!video) return []
    const rest = allVideos.filter((v) => String(v.id) !== String(video.id))
    return [
      ...rest.filter((v) => v.category === video.category),
      ...rest.filter((v) => v.category !== video.category),
    ]
  }, [allVideos, video])

  const handleQualityChange = (next) => {
    pendingTimeRef.current = playerRef.current?.currentTime ?? null
    setQuality(next)
  }

  const restoreTime = (e) => {
    if (pendingTimeRef.current != null) {
      try {
        e.currentTarget.currentTime = pendingTimeRef.current
      } catch {
        // ignore — metadata not ready
      }
      pendingTimeRef.current = null
    }
  }

  if (loading || !video) {
    return (
      <div className="mx-auto w-full max-w-[1400px] px-4 py-5 sm:px-6">
        <div className="animate-pulse">
          <div className="aspect-video w-full rounded-xl bg-surface-strong" />
          <div className="mt-5 h-6 w-2/3 rounded bg-surface-strong" />
          <div className="mt-4 h-4 w-1/3 rounded bg-surface-strong" />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] px-4 py-5 sm:px-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <div className="mb-3 flex justify-end">
            <Select value={quality} onValueChange={handleQualityChange}>
              <SelectTrigger className="h-8 bg-base text-xs" aria-label="Playback quality">
                <Settings2 className="h-3.5 w-3.5 text-ink-soft" />
                <span className="text-ink-soft">Quality</span>
                <SelectValue placeholder="Auto" />
              </SelectTrigger>
              <SelectContent align="end">
                {QUALITIES.map((q) => (
                  <SelectItem key={q} value={q}>
                    {q === "auto" ? "Auto — recommended" : qualityLabel(q)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="overflow-hidden rounded-xl bg-black ring-1 ring-line">
            <video
              ref={playerRef}
              key={`${video.id}-${quality}`}
              src={getVideoSrc(video, quality)}
              poster={video.thumbnail}
              controls
              autoPlay
              playsInline
              onLoadedMetadata={restoreTime}
              className="aspect-video w-full bg-black"
            />
          </div>

          <h1 className="mt-4 text-lg font-bold leading-snug text-ink sm:text-xl">{video.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={video.channelAvatar} alt={video.channel} />
                <AvatarFallback>{video.channel.slice(0, 1)}</AvatarFallback>
              </Avatar>
              <div className="leading-tight">
                <p className="text-[15px] font-semibold text-ink">{video.channel}</p>
                <p className="text-xs text-ink-soft">{video.subscribers}</p>
              </div>
              <Button onClick={() => setSubscribed((v) => !v)} variant={subscribed ? "secondary" : "default"} className="ml-2">
                {subscribed ? "Subscribed" : "Subscribe"}
              </Button>
            </div>

            <div className="ml-auto flex items-center overflow-hidden rounded-full bg-surface">
              <button
                onClick={() => {
                  setLiked((v) => !v)
                  setDisliked(false)
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-strong"
                aria-label="Like video"
              >
                <ThumbsUp className={cn("h-4 w-4", liked && "text-primary")} />
                <span className="font-medium">{video.likes}</span>
              </button>
              <span className="h-5 w-px bg-line" />
              <button
                onClick={() => {
                  setDisliked((v) => !v)
                  setLiked(false)
                }}
                className="px-3 py-2 text-ink transition-colors hover:bg-surface-strong"
                aria-label="Dislike video"
              >
                <ThumbsDown className={cn("h-4 w-4", disliked && "text-primary")} />
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-surface p-4 text-sm">
            <p className="font-medium text-ink">
              {video.views} · {video.uploadedAt}
            </p>
            <p className={cn("mt-1.5 whitespace-pre-line leading-relaxed text-ink", !expanded && "line-clamp-2")}>
              {video.description}
            </p>
            <button
              onClick={() => setExpanded((v) => !v)}
              className="mt-2 flex items-center gap-1 font-medium text-ink hover:text-primary"
            >
              {expanded ? "Show less" : "…more"}
              <ChevronDown className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} />
            </button>
          </div>
        </div>

        <aside className="min-w-0">
          <h2 className="mb-3 text-base font-semibold text-ink">Up next</h2>
          <div className="space-y-3.5">
            {upNext.map((v) => (
              <UpNextCard key={v.id} video={v} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
