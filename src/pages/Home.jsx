
import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";

import VideoCard from "@/components/public/home/VideoCard";
import { Button } from "@/components/ui/button";
import useCategories from "@/hooks/public/useCategories";
import useVideos from "@/hooks/public/useVideos";
import { HomeSkeleton } from "@/components/shared/HomeSkeleton";
import EmptyState from "@/components/shared/EmptyState";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default function Home() {
  const { query } = useOutletContext();
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const {
    categories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
  } = useCategories();

  const {
    videos,
    isLoading,
    isLoadingMore,
    error,
    hasMore,
    loadMore,
  } = useVideos(query, selectedCategoryId);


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
      <div className="sticky top-16 z-20 -mx-3 border-b border-line bg-base/95 px-3 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          aria-label="Filter videos by category"
        >
          <Button
            type="button"
            variant={selectedCategoryId === null ? "chipActive" : "chip"}
            size="sm"
            className="shrink-0 rounded-full"
            onClick={() => setSelectedCategoryId(null)}
          >
            All
          </Button>

          {categories.map((category) => (
            <Button
              key={category.id}
              type="button"
              variant={
                selectedCategoryId === category.id
                  ? "chipActive"
                  : "chip"
              }
              size="sm"
              className="shrink-0 rounded-full"
              onClick={() => setSelectedCategoryId(category.id)}
            >
              {category.name}
            </Button>
          ))}

          {isCategoriesLoading && (
            <span className="inline-flex h-8 items-center px-2 text-xs text-ink-soft">
              Loading categories...
            </span>
          )}
        </div>

        {categoriesError && (
          <p className="mt-2 text-xs text-red-500">{categoriesError}</p>
        )}
      </div>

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

      {isLoadingMore && !error && (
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
