import { useEffect, useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ExternalLink, X } from "lucide-react";
import { usePersistentPlayer } from "@/contexts/PersistentPlayerContext";

export default function PersistentPlayer() {
  const location = useLocation();

  const videoRef = useRef(null);
  const miniSlotRef = useRef(null);
  const currentTimeRef = useRef(0);
  const isPlayingRef = useRef(false);

  const {
    activeVideo,
    currentTime,
    isPlaying,
    setCurrentTime,
    setIsPlaying,
    clearPlayer,
  } = usePersistentPlayer();

  const onWatchPage =
    activeVideo && location.pathname === `/watch/${activeVideo.id}`;

  const visible = Boolean(activeVideo && !onWatchPage);

  // Keep current playback time updated
  useEffect(() => {
    currentTimeRef.current = currentTime;
  }, [currentTime]);

  // Keep playback state updated
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Move the same video element between players

  // Move the video element to the correct container
  useLayoutEffect(() => {
    if (!activeVideo || !videoRef.current) return;

    const video = videoRef.current;

    const moveVideo = () => {
      if (!videoRef.current) return false;

      if (onWatchPage) {
        const watchTarget = document.getElementById("watch-player-target");

        // Watch page is not ready yet.
        // Do NOT leave the video inside the hidden mini player.
        if (!watchTarget) return false;

        if (video.parentElement !== watchTarget) {
          watchTarget.appendChild(video);
        }

        video.classList.remove("aspect-video");
        video.classList.add("h-full", "w-full", "object-contain");

        Object.assign(video.style, {
          width: "100%",
          height: "100%",
          display: "block",
          background: "black",
          visibility: "visible",
          opacity: "1",
        });

        return true;
      }

      // Move back to mini player when leaving Watch page
      if (miniSlotRef.current) {
        if (video.parentElement !== miniSlotRef.current) {
          miniSlotRef.current.appendChild(video);
        }

        video.classList.remove("h-full");
        video.classList.add("aspect-video", "w-full", "object-contain");

        Object.assign(video.style, {
          width: "",
          height: "",
          display: "",
          background: "",
          visibility: "",
          opacity: "",
        });

        return true;
      }

      return false;
    };

    // Try immediately
    const moved = moveVideo();

    // If Watch target does not exist yet, wait for it.
    if (onWatchPage && !moved) {
      const observer = new MutationObserver(() => {
        if (moveVideo()) {
          observer.disconnect();
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      return () => observer.disconnect();
    }
  }, [activeVideo, onWatchPage]);

  // Handle video source and playback restoration
  useEffect(() => {
    if (!activeVideo || !videoRef.current) return;

    const video = videoRef.current;

    const resume = () => {
      const savedTime = currentTimeRef.current;

      const duration = Number.isFinite(video.duration)
        ? video.duration
        : savedTime;

      video.currentTime = Math.min(savedTime, duration);

      if (isPlayingRef.current) {
        video.play().catch(() => {});
      }
    };

    if (video.src !== activeVideo.src) {
      video.src = activeVideo.src;
    }

    video.load();

    if (video.readyState >= 1) {
      resume();
    } else {
      video.addEventListener("loadedmetadata", resume, { once: true });
    }

    return () => {
      video.removeEventListener("loadedmetadata", resume);
    };
  }, [activeVideo]);

  if (!activeVideo) return null;

  return (
    <div
      className={
        visible
          ? "fixed bottom-4 right-4 z-[100] w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-black shadow-2xl"
          : "hidden"
      }
    >
      <div ref={miniSlotRef}>
        <video
          ref={videoRef}
          src={activeVideo.src}
          poster={activeVideo.poster || undefined}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full bg-black object-contain"
          onTimeUpdate={(event) =>
            setCurrentTime(event.currentTarget.currentTime)
          }
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={clearPlayer}
        />
      </div>

      <div className="flex items-center gap-3 bg-surface px-3 py-2.5">
        <Link
          to={`/watch/${activeVideo.id}`}
          className="min-w-0 flex-1 truncate text-sm font-semibold text-ink hover:text-primary"
        >
          {activeVideo.title}
        </Link>

        <Link
          to={`/watch/${activeVideo.id}`}
          aria-label="Open full watch screen"
          className="rounded-lg p-1.5 text-ink-soft hover:bg-surface-strong hover:text-ink"
        >
          <ExternalLink className="size-4" />
        </Link>

        <button
          type="button"
          onClick={clearPlayer}
          aria-label="Close persistent video"
          className="rounded-lg p-1.5 text-ink-soft hover:bg-surface-strong hover:text-ink"
        >
          <X className="size-4" />
        </button>
      </div>
    </div>
  );
}
