import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"

export default function UpNextCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`} className="group flex gap-2.5 transition-smooth hover:bg-surface/50 rounded-lg p-1.5 hover:rounded-md">
      <div className="relative block w-40 shrink-0 overflow-hidden rounded-lg bg-surface sm:w-44">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {video.isLive ? (
          <Badge variant="live" className="absolute bottom-1.5 left-1.5 text-[10px]">Live</Badge>
        ) : (
          <Badge className="absolute bottom-1.5 right-1.5 text-[11px]">{video.duration}</Badge>
        )}
      </div>
      <div className="min-w-0 flex-1 py-0.5">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-ink group-hover:text-ink/90">{video.title}</h3>
        <p className="mt-1 block truncate text-xs text-ink-soft">{video.channel}</p>
      </div>
    </Link>
  )
}
