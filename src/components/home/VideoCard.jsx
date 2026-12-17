import { Link } from "react-router-dom"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export default function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`} className="block min-w-0 transition-smooth">
      <div className="relative block overflow-hidden rounded-xl bg-base group">
        <img
          src={video.thumbnail}
          alt={video.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {video.isLive ? (
          <Badge variant="live" className="absolute bottom-2 left-2">Live</Badge>
        ) : (
          <Badge className="absolute bottom-2 right-2">{video.duration}</Badge>
        )}
      </div>

      <div className="flex gap-3 pt-2.5">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarImage src={video.channelAvatar} alt={video.channel} />
          <AvatarFallback>{video.channel.slice(0, 1)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[14px] font-medium leading-snug text-ink group-hover:text-ink/90">
            {video.title}
          </h3>
          <p className="mt-1 block truncate text-[12px] text-ink-soft">{video.channel}</p>
          <p className="block truncate text-[12px] text-ink-soft">
            {video.views} · {video.uploadedAt}
          </p>
        </div>
      </div>
    </Link>
  )
}
