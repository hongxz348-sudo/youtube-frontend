import { useEffect } from "react";
import CategoryChips from "@/components/home/CategoryChips";
import VideoCard from "@/components/home/VideoCard";
import useVideos from "@/hooks/useVideos";
import { HomeSkeleton } from "@/components/shared/HomeSkeleton";
import EmptyState from "@/components/shared/EmptyState";

export default function Home() {
  const { videos, isLoading } = useVideos();

  return (
    <div className="mx-auto w-full max-w-[1600px] px-3 sm:px-6">
      {/* <div className="sticky top-16 z-30 bg-base/90 backdrop-blur border-b border-line/50">
        <CategoryChips categories={categories} active={category} onChange={setCategory} />
      </div> */}

      {isLoading ? (
        <HomeSkeleton />
      ) : (
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 pb-16 pt-4 min-[540px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      )}

      {videos && videos.length === 0 && <EmptyState />}
    </div>
  );
}
