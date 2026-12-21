import { useEffect, useState } from "react";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import videoService from "@/services/videoService";

export default function UpdateVideo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("PUBLIC");
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadVideo = async () => {
      try {
        setIsLoading(true);
        setError("");
        const video = await videoService.getVideoById(id);

        if (!isMounted) return;
        setTitle(video.title || "");
        setDescription(video.description || "");
        setVisibility(video.visibility || "PUBLIC");
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError.response?.data?.message ||
              "Failed to load video information.",
          );
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadVideo();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      toast.error("Video title is required.");
      return;
    }

    try {
      setIsUpdating(true);
      await videoService.updateVideoInfo(id, {
        title: title.trim(),
        description: description.trim(),
        visibility,
      });
      toast.success("Video updated successfully.");
      navigate("/dashboard/videos");
    } catch (updateError) {
      toast.error(
        updateError.response?.data?.message ||
          "Something went wrong while updating the video.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-10">
      <Link
        to="/dashboard/videos"
        className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-4" />
        Back to videos
      </Link>

      <div className="mt-6">
        <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Update video
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Change your video details and visibility.
        </p>
      </div>

      {isLoading ? (
        <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-6 py-16 text-sm text-ink-soft">
          <Loader2 className="size-5 animate-spin" />
          Loading video...
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm text-red-500">
          {error}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-7"
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="video-title" className="text-sm font-medium text-ink">
                Title
              </label>
              <Input
                id="video-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={200}
                disabled={isUpdating}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="video-description"
                className="text-sm font-medium text-ink"
              >
                Description
              </label>
              <textarea
                id="video-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={2000}
                rows={6}
                disabled={isUpdating}
                className="w-full resize-none rounded-xl border border-line bg-base px-3.5 py-3 text-sm text-ink outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="video-visibility"
                className="text-sm font-medium text-ink"
              >
                Visibility
              </label>
              <Select
                value={visibility}
                onValueChange={setVisibility}
                disabled={isUpdating}
              >
                <SelectTrigger
                  id="video-visibility"
                  className="h-10 w-full rounded-xl"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PUBLIC">Public</SelectItem>
                  <SelectItem value="UNLISTED">Unlisted</SelectItem>
                  <SelectItem value="PRIVATE">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-7 flex justify-end gap-3 border-t border-line pt-5">
            <Button
              asChild
              variant="outline"
              disabled={isUpdating}
            >
              <Link to="/dashboard/videos">Cancel</Link>
            </Button>
            <Button
              type="submit"
              variant="chipActive"
              disabled={isUpdating}
            >
              {isUpdating ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Save />
              )}
              Save changes
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
