import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Image as ImageIcon,
  Loader2,
  Upload,
  Video,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import validateVideo from "@/lib/validations/videoValidation";
import videoService from "@/services/videoService";

export default function UploadVideo() {
  const navigate = useNavigate();

  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);

  const [videoPreview, setVideoPreview] = useState("");
  const [thumbnailPreview, setThumbnailPreview] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState("PUBLIC");

  const [errors, setErrors] = useState({});
  const [uploadStatus, setUploadStatus] = useState("idle");
  const [uploadProgress, setUploadProgress] = useState(0);

  // Clean up video preview URL
  useEffect(() => {
    return () => {
      if (videoPreview) {
        URL.revokeObjectURL(videoPreview);
      }
    };
  }, [videoPreview]);

  // Clean up thumbnail preview URL
  useEffect(() => {
    return () => {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview);
      }
    };
  }, [thumbnailPreview]);

  // Select video
  const selectVideo = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));

    setErrors((current) => ({
      ...current,
      videoFile: undefined,
    }));

    setUploadStatus("idle");
    event.target.value = "";
  };

  // Select thumbnail
  const selectThumbnail = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));

    setErrors((current) => ({
      ...current,
      thumbnail: undefined,
    }));

    setUploadStatus("idle");
    event.target.value = "";
  };

  // Remove video
  const removeVideo = () => {
    setVideoFile(null);
    setVideoPreview("");
  };

  // Remove thumbnail
  const removeThumbnail = () => {
    setThumbnail(null);
    setThumbnailPreview("");
  };

  // Upload video
  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateVideo({
      videoFile,
      thumbnail,
      title,
      description,
      visibility,
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const formData = new FormData();

    formData.append(
      "data",
      new Blob(
        [
          JSON.stringify({
            title,
            description,
            visibility,
          }),
        ],
        {
          type: "application/json",
        },
      ),
    );

    formData.append("video", videoFile);

    if (thumbnail) {
      formData.append("thumbnail", thumbnail);
    }

    try {
      setUploadStatus("uploading"); 
      setUploadProgress(0);
      setErrors({});

      await videoService.uploadVideo(formData, (progress) => {
        setUploadProgress(progress);
      });

      setUploadProgress(100);
      setUploadStatus("uploaded");
    } catch (error) {
      setUploadStatus("idle");

      setErrors({
        upload:
          error.response?.data?.message ||
          "Something went wrong while uploading.",
      });
    }
  };

  // Form width
  const containerStyle = {
    width: "100%",
    maxWidth: "730px",
    marginLeft: "auto",
    marginRight: "auto",
    padding: "32px 20px",
    boxSizing: "border-box",
  };

  return (
    <main style={containerStyle}>
      <div className="mb-8">
        <p className="text-sm text-ink-soft">Upload a video</p>

        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Share something new
        </h1>

        <p className="mt-2 text-sm text-ink-soft">
          Upload your video and share it with others.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="space-y-7">
          {/* Video Upload */}
          <div className="space-y-3">
            <Label htmlFor="video-file" className="text-sm text-ink">
              Video file <span className="text-red-500">*</span>
            </Label>

            {videoPreview ? (
              <div className="overflow-hidden rounded-xl border border-line bg-black">
                <video
                  src={videoPreview}
                  controls
                  preload="metadata"
                  className="aspect-video w-full object-contain"
                />

                <div className="flex items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">
                      {videoFile.name}
                    </p>

                    <p className="text-xs text-ink-soft">
                      {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={removeVideo}
                    disabled={uploadStatus === "uploading"}
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <label
                htmlFor="video-file"
                style={{ minHeight: "300px" }}
                className="flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface px-6 text-center transition-colors hover:border-primary"
              >
                <span className="mb-5 flex size-16 items-center justify-center rounded-full bg-surface-strong">
                  <Upload className="size-7 text-ink-soft" />
                </span>

                <span className="font-medium text-ink">Choose a video</span>

                <span className="mt-2 text-sm text-ink-soft">
                  Select your video file to upload
                </span>

                <span className="mt-3 text-xs text-ink-soft">
                  MP4, WebM or MOV · Max 500 MB
                </span>
              </label>
            )}

            <input
              id="video-file"
              type="file"
              accept="video/*"
              className="hidden"
              onChange={selectVideo}
              disabled={uploadStatus === "uploading"}
            />

            {errors.videoFile && (
              <p className="text-sm text-red-500">{errors.videoFile}</p>
            )}
          </div>

          {/* Thumbnail Upload */}
          <div className="space-y-3">
            <Label htmlFor="thumbnail" className="text-sm text-ink">
              Thumbnail{" "}
              <span className="font-normal text-ink-soft">(optional)</span>
            </Label>

            {thumbnailPreview ? (
              <div className="flex min-h-40 items-center gap-4 rounded-xl border border-line bg-surface p-4">
                <img
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  className="h-24 w-36 shrink-0 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {thumbnail.name}
                  </p>

                  <p className="mt-1 text-xs text-ink-soft">
                    {(thumbnail.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={removeThumbnail}
                  disabled={uploadStatus === "uploading"}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ) : (
              <label
                htmlFor="thumbnail"
                style={{ minHeight: "160px" }}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-surface transition-colors hover:border-primary"
              >
                <ImageIcon className="size-8 text-ink-soft" />

                <span className="text-sm font-medium text-ink">
                  Choose a thumbnail
                </span>

                <span className="text-xs text-ink-soft">
                  JPG or PNG · Max 5 MB
                </span>
              </label>
            )}

            <input
              id="thumbnail"
              type="file"
              accept="image/jpeg,image/png"
              className="hidden"
              onChange={selectThumbnail}
              disabled={uploadStatus === "uploading"}
            />

            {errors.thumbnail && (
              <p className="text-sm text-red-500">{errors.thumbnail}</p>
            )}
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm text-ink">
              Title <span className="text-red-500">*</span>
            </Label>

            <Input
              id="title"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);

                setErrors((current) => ({
                  ...current,
                  title: undefined,
                }));
              }}
              maxLength={200}
              placeholder="Add a title"
              className="h-10 rounded-lg"
              disabled={uploadStatus === "uploading"}
            />

            <p className="text-right text-xs text-ink-soft">
              {title.length}/200
            </p>

            {errors.title && (
              <p className="text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm text-ink">
              Description
            </Label>

            <textarea
              id="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={2000}
              rows={5}
              placeholder="Tell viewers about your video"
              disabled={uploadStatus === "uploading"}
              className="w-full resize-none rounded-lg border border-line bg-base px-3.5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-primary focus:ring-2 focus:ring-primary/15"
            />

            <p className="text-right text-xs text-ink-soft">
              {description.length}/2000
            </p>
          </div>

          {/* Visibility */}
          <div className="space-y-2">
            <Label htmlFor="visibility" className="text-sm  text-ink">
              Visibility
            </Label>

            <Select
              modal={false}
              value={visibility}
              onValueChange={setVisibility}
              disabled={uploadStatus === "uploading"}
            >
              <SelectTrigger className="h-10 w-full rounded-lg">
                <SelectValue placeholder="Choose visibility" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="PUBLIC">Public</SelectItem>
                <SelectItem value="UNLISTED">Unlisted</SelectItem>
                <SelectItem value="PRIVATE">Private</SelectItem>
              </SelectContent>
            </Select>

            <p className="text-xs text-ink-soft mt-4">
              {visibility === "PUBLIC" &&
                "Anyone can find and watch this video."}

              {visibility === "UNLISTED" &&
                "Only people with the video link can watch."}

              {visibility === "PRIVATE" && "Only you can watch this video."}
            </p>
          </div>

          {/* Upload Progress */}
          {uploadStatus !== "idle" && (
            <div
              aria-live="polite"
              className="rounded-xl border border-line bg-surface p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {uploadStatus === "uploading" ? (
                    <Loader2 className="size-4 animate-spin text-primary" />
                  ) : (
                    <CheckCircle2 className="size-4 text-green-500" />
                  )}

                  <p className="text-sm font-medium text-ink">
                    {uploadStatus === "uploading"
                      ? "Uploading your files..."
                      : "Upload complete"}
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

          {/* Error */}
          {errors.upload && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-500">
              {errors.upload}
            </p>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-line pt-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              disabled={uploadStatus === "uploading"}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="chipActive"
              disabled={uploadStatus === "uploading"}
            >
              {uploadStatus === "uploading" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Uploading...
                </>
              ) : uploadStatus === "uploaded" ? (
                <>
                  <CheckCircle2 className="size-4" />
                  Uploaded
                </>
              ) : (
                <>
                  <Upload className="size-4" />
                  Upload video
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
    </main>
  );
}
