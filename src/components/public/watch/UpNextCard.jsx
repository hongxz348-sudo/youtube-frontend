import { Link } from "react-router-dom"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { formatDuration } from "@/utils/formatDuration"
import formatDate from "@/utils/formatDate"

function getThumbnailUrl(path) {
  if (!path) return ""
  if (path.startsWith("http")) return path
  return `${import.meta.env.VITE_API_URL}${path}`
}

function getProfileUrl(path) {
  if (!path) return undefined
  if (path.startsWith("http")) return path
  return `${import.meta.env.VITE_API_URL}${path}`
}

export default function UpNextCard({ video }) {
  const thumbnailUrl = getThumbnailUrl(video.thumbnailUrl)
  const profileUrl = getProfileUrl(video.uploaderProfileUrl)
  const viewCount = Number(video.viewCount ?? video.views ?? 0)

  return (
    <Link to={`/watch/${video.id}`} className="group flex gap-2.5 transition-smooth hover:bg-surface/50 rounded-lg p-1.5 hover:rounded-md">
      <div className="relative block w-40 shrink-0 overflow-hidden rounded-lg bg-surface sm:w-44">
        <img
          src={thumbnailUrl}
          alt={video.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {video.durationSeconds != null && (
          <Badge className="absolute bottom-1.5 right-1.5 text-[11px]">
            {formatDuration(video.durationSeconds)}
          </Badge>
        )}
      </div>
      <div className="min-w-0 flex-1 py-0.5">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink group-hover:text-ink/90">{video.title}</h3>
        <div className="mt-2 flex items-center gap-2">
          <Avatar className="h-6 w-6 shrink-0 ring-1 ring-line">
            <AvatarImage
              src={profileUrl}
              alt={video.uploaderName || "Channel"}
            />
            <AvatarFallback className="text-[10px]">
              {video.uploaderName?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <p className="truncate text-xs text-ink-soft">
            {video.uploaderName || "Unknown uploader"}
          </p>
        </div>
        <p className="mt-1 text-xs text-ink-soft">
          {viewCount.toLocaleString()} views · {formatDate(video.createdAt)}
        </p>
      </div>
    </Link>
  )
}
