const validateVideo = ({
  videoFile,
  thumbnail,
  title,
  description,
  visibility,
  categoryId,
}) => {
  const errors = {}

  if (!videoFile) {
    errors.videoFile = "Choose a video file."
  } else if (!videoFile.type.startsWith("video/")) {
    errors.videoFile = "Choose a valid video file."
  } else if (videoFile.size > 500 * 1024 * 1024) {
    errors.videoFile = "Video must be smaller than 500 MB."
  }

  if (thumbnail) {
    if (!thumbnail.type.startsWith("image/")) {
      errors.thumbnail = "Thumbnail must be an image file."
    } else if (thumbnail.size > 5 * 1024 * 1024) {
      errors.thumbnail = "Thumbnail must be smaller than 5 MB."
    }
  }

  if (!title.trim()) {
    errors.title = "Title is required."
  } else if (title.length > 200) {
    errors.title = "Title must be 200 characters or less."
  }

  if (description.length > 2000) {
    errors.description = "Description must be 2000 characters or less."
  }

  if (!["PUBLIC", "UNLISTED", "PRIVATE"].includes(visibility)) {
    errors.visibility = "Choose a valid visibility."
  }

  if (!categoryId) {
    errors.categoryId = "Choose a category."
  }

  return errors
}

export default validateVideo
