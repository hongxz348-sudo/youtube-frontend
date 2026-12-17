import api, { hasApi } from "@/lib/api"
import { CATEGORIES, subscriptions as mockSubscriptions, videos as mockVideos } from "@/data/videos"

export const QUALITIES = ["auto", "1080", "720", "480", "360"]

function parseViews(value) {
  if (typeof value === "number") return value
  if (!value) return 0
  const n = parseFloat(value)
  if (value.includes("M")) return Math.round(n * 1_000_000)
  if (value.includes("K")) return Math.round(n * 1_000)
  return Math.round(n) || 0
}

export function normalizeVideo(raw) {
  const singleUrl = raw.videoUrl || raw.url || raw.fileUrl || raw.video_url || ""
  const provided = raw.sources || raw.qualities || {}
  const sources = {}
  for (const q of QUALITIES) {
    sources[q] = provided[q] || provided[`${q}p`] || singleUrl
  }

  const viewsCount = raw.viewsCount ?? parseViews(raw.views)

  return {
    id: raw.id ?? raw._id,
    title: raw.title || "Untitled video",
    channel: raw.channel || raw.channelName || raw.author || "Unknown channel",
    channelAvatar: raw.channelAvatar || raw.channelImage || raw.avatar || "",
    subscribers: raw.subscribers || "",
    thumbnail: raw.thumbnail || raw.thumbnailUrl || `https://picsum.photos/seed/video-${raw.id}/640/360`,
    duration: raw.duration || "",
    views: raw.views || (viewsCount ? `${viewsCount.toLocaleString()} views` : ""),
    viewsCount,
    uploadedAt: raw.uploadedAt || raw.createdAt || "",
    uploadedDays: raw.uploadedDays ?? 0,
    category: raw.category || "All",
    isLive: Boolean(raw.isLive),
    videoUrl: sources.auto,
    sources,
    likes: raw.likes || "",
    description: raw.description || "",
    comments: Array.isArray(raw.comments) ? raw.comments : [],
  }
}

function unwrapList(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.videos)) return data.videos
  if (Array.isArray(data?.data)) return data.data
  return []
}

// GET /videos — falls back to mock data when no API is configured/reachable.
export async function fetchVideos() {
  if (!hasApi) return mockVideos.map(normalizeVideo)
  try {
    const { data } = await api.get("/videos")
    const list = unwrapList(data)
    return list.length ? list.map(normalizeVideo) : mockVideos.map(normalizeVideo)
  } catch {
    return mockVideos.map(normalizeVideo)
  }
}

// GET /videos/:id
export async function fetchVideoById(id) {
  if (!hasApi) {
    const found = mockVideos.find((v) => String(v.id) === String(id))
    return found ? normalizeVideo(found) : null
  }
  try {
    const { data } = await api.get(`/videos/${id}`)
    return normalizeVideo(data?.data ?? data?.video ?? data)
  } catch {
    const found = mockVideos.find((v) => String(v.id) === String(id))
    return found ? normalizeVideo(found) : null
  }
}

// GET /categories — always keeps "All" first.
export async function fetchCategories() {
  if (!hasApi) return CATEGORIES
  try {
    const { data } = await api.get("/categories")
    const list = unwrapList(data).map((c) => (typeof c === "string" ? c : c.name))
    return list.length ? ["All", ...list.filter((c) => c !== "All")] : CATEGORIES
  } catch {
    return CATEGORIES
  }
}

// GET /subscriptions (your API can also expose /channels/subscriptions — change the path here)
export async function fetchSubscriptions() {
  if (!hasApi) return mockSubscriptions
  try {
    const { data } = await api.get("/subscriptions")
    const list = unwrapList(data)
    return list.length
      ? list.map((s) => ({
          name: s.name || s.channel || "Channel",
          avatar: s.avatar || s.channelAvatar || "",
          isLive: Boolean(s.isLive),
        }))
      : mockSubscriptions
  } catch {
    return mockSubscriptions
  }
}

export function getVideoSrc(video, quality) {
  if (!video) return ""
  return video.sources?.[quality] || video.videoUrl || ""
}
