
import { useEffect, useRef } from "react";
import { useOutletContext } from "react-router-dom";

import VideoCard from "@/components/public/home/VideoCard";
import useVideos from "@/hooks/public/useVideos";
import { HomeSkeleton } from "@/components/shared/HomeSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function Home() {
  const { query } = useOutletContext();

  const {
    videos,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    loadMore,
  } = useVideos(query);


  const observerRef = useRef(null);

  useEffect(() => {
    const element = observerRef.current;

    if (!element || !hasMore || isLoading || isLoadingMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      {
        rootMargin: "300px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasMore, isLoading, isLoadingMore, loadMore]);

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-6">

      {isLoading ? (
        <HomeSkeleton />
      ) : (
        <>
          {videos.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 pt-4 min-[540px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {videos.map((video, index) => (
                <ScrollReveal
                  key={video.id}
                  delay={(index % 4) * 90}
                  distance={8}
                >
                  <VideoCard video={video} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </>
      )}

      {isLoadingMore && (
        <div className="flex justify-center py-8">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent" />
        </div>
      )}

      {error && (
        <p className="py-6 text-center text-sm text-red-500">
          {error}
        </p>
      )}

      {!isLoading && hasMore && (
        <div ref={observerRef} className="h-10" />
      )}

    </div>
  );
}
