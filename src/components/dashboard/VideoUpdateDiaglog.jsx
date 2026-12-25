
import { useEffect, useRef, useState } from "react";
import { Image, Loader2, Save, Upload, Video, X } from "lucide-react";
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

import dashboardVideoService from "@/services/dashboard/dashboardVideoService";
import useCategories from "@/hooks/public/useCategories";

export default function VideoUpdateDiaglog({
  video,
  open,
  onClose,
  onUpdated,
}) {
  const [title, setTitle] = useState(video?.title || "");
  const [description, setDescription] = useState(
    video?.description || "",
  );
  const [visibility, setVisibility] = useState(
    video?.visibility || "PUBLIC",
  );
  const [categoryId, setCategoryId] = useState(
    video?.categoryId || video?.category?.id || "",
  );


  const {
    categories,
    isLoading: isCategoriesLoading,
    error: categoriesError,
  } = useCategories();

  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState("");
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const videoInputRef = useRef(null);
  const thumbnailInputRef = useRef(null);

  const [isUpdating, setIsUpdating] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );
  const visibilityLabel = {
    PUBLIC: "Public",
    UNLISTED: "Unlisted",
    PRIVATE: "Private",
  }[visibility];

  useEffect(() => {
    return () => {
      if (videoPreview) URL.revokeObjectURL(videoPreview);
    };
  }, [videoPreview]);

  useEffect(() => {
    return () => {
      if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);
    };
  }, [thumbnailPreview]);

  if (!open || !video) return null;

  const resolveMediaUrl = (path) => {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return `${import.meta.env.VITE_API_URL || ""}${path}`;
  };

  const selectVideo = (event) => {
    const file = event.target.files?.[0] || null;
    setVideoFile(file);
    setVideoPreview(file ? URL.createObjectURL(file) : "");
    event.target.value = "";
  };

  const selectThumbnail = (event) => {
    const file = event.target.files?.[0] || null;
    setThumbnailFile(file);
    setThumbnailPreview(file ? URL.createObjectURL(file) : "");
    event.target.value = "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      toast.error("Video title is required.");
      return;
    }

    if (!categoryId) {
      toast.error("Choose a category.");
      return;
    }

    try {
      setIsUpdating(true);
      setUploadProgress(0);

      await dashboardVideoService.updateVideo(
        video.id,
        {
          title: title.trim(),
          description: description.trim(),
          visibility,
          categoryId,
        },
        videoFile,
        thumbnailFile,
        (progress) => {
          setUploadProgress(progress);
        }
      );

      setUploadProgress(100);
      await onUpdated();

      toast.success("Video updated successfully.");
      onClose();
    } catch (error) {
      setUploadProgress(0);
      toast.error(
        error.response?.data?.message ||
          "Failed to update video."
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isUpdating) {
          onClose();
        }
      }}
    >
      <section className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-line px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Update video
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Edit your video details and visibility.
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            disabled={isUpdating}
          >
            <X />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">

            {/* Media previews */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm font-medium text-ink">Video preview</p>
                <div className="overflow-hidden rounded-lg border border-line bg-black">
                  <video
                    src={
                      videoPreview ||
                      resolveMediaUrl(video.videoUrl) ||
                      undefined
                    }
                    controls
                    preload="metadata"
                    className="aspect-video w-full object-contain"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => videoInputRef.current?.click()}
                  disabled={isUpdating}
                  className="w-full rounded-lg"
                >
                  <Upload />
                  Change video
                </Button>
                <p className="flex items-center gap-1.5 break-all text-xs text-ink-soft">
                  <Video className="size-3.5 shrink-0" />
                  {videoFile
                    ? videoFile.name
                    : "The current video will be kept."}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-ink">
                  Thumbnail preview
                </p>
                <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg border border-line bg-base">
                  {thumbnailPreview || video.thumbnailUrl ? (
                    <img
                      src={
                        thumbnailPreview ||
                        resolveMediaUrl(video.thumbnailUrl)
                      }
                      alt="Video thumbnail preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Image className="size-8 text-ink-soft" />
                  )}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => thumbnailInputRef.current?.click()}
                  disabled={isUpdating}
                  className="w-full rounded-lg"
                >
                  <Upload />
                  Change thumbnail
                </Button>
                <p className="flex items-center gap-1.5 break-all text-xs text-ink-soft">
                  <Image className="size-3.5 shrink-0" />
                  {thumbnailFile
                    ? thumbnailFile.name
                    : "The current thumbnail will be kept."}
                </p>
              </div>
            </div>

            <input
              id="update-video-file"
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={selectVideo}
              disabled={isUpdating}
              className="hidden"
            />
            <input
              id="update-thumbnail-file"
              ref={thumbnailInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={selectThumbnail}
              disabled={isUpdating}
              className="hidden"
            />

            {isUpdating && (
              <div
                aria-live="polite"
                className="rounded-xl border border-line bg-surface p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin text-primary" />
                    <p className="text-sm font-medium text-ink">
                      Uploading your files...
                    </p>
                  </div>

                  <span className="text-sm font-medium text-ink">
                    {uploadProgress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-surface-strong">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">Title</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={200}
                disabled={isUpdating}
                className="rounded-lg"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={2000}
                rows={4}
                disabled={isUpdating}
                className="w-full resize-none rounded-lg border border-line bg-base px-3.5 py-3 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 disabled:opacity-50"
              />
            </div>

            {/* Visibility */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">
                Visibility
              </label>
              <Select
                value={visibility}
                onValueChange={setVisibility}
                disabled={isUpdating}
              >
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue placeholder="Choose visibility">
                    {visibilityLabel}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent
                  side="bottom"
                  avoidCollisions={false}
                  className="z-[130]"
                >
                  <SelectItem value="PUBLIC">Public</SelectItem>
                  <SelectItem value="UNLISTED">Unlisted</SelectItem>
                  <SelectItem value="PRIVATE">Private</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-ink">
                Category <span className="text-red-500">*</span>
              </label>
              <Select
                value={categoryId}
                onValueChange={setCategoryId}
                disabled={isUpdating || isCategoriesLoading}
              >
                <SelectTrigger className="h-10 w-full rounded-lg">
                  <SelectValue
                    placeholder={
                      isCategoriesLoading
                        ? "Loading categories..."
                        : "Choose a category"
                    }
                  >
                    {selectedCategory?.name}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent
                  side="bottom"
                  avoidCollisions={false}
                  className="z-[130]"
                >
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {categoriesError && (
                <p className="text-sm text-red-500">{categoriesError}</p>
              )}
            </div>

          </div>

          {/* Footer */}
          <div className="flex shrink-0 justify-end gap-3 border-t border-line px-5 py-4 sm:px-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isUpdating}
            >
              Cancel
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
      </section>
    </div>
  );
}
