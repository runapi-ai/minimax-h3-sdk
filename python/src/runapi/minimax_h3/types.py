"""MiniMax H3 model lists, enums, and response models."""

from __future__ import annotations

from runapi.core import BaseModel, TaskResponse, optional, required


class MediaUrl(BaseModel):
    url = optional(str)


class VideoTaskResponse(TaskResponse):
    """Response for a video generation task."""

    id = required(str)
    status = optional(str, enum=lambda: TaskResponse.Status.ALL)
    videos = optional([lambda: MediaUrl])
    error = optional(str)


class CompletedVideoTaskResponse(VideoTaskResponse):
    """Narrowed response from ``run()`` once polling observes completion."""

    videos = required([lambda: MediaUrl])


class ImageTaskResponse(TaskResponse):
    """Response for an image generation task."""

    id = required(str)
    status = optional(str, enum=lambda: TaskResponse.Status.ALL)
    images = optional([lambda: MediaUrl])
    error = optional(str)


class CompletedImageTaskResponse(ImageTaskResponse):
    """Completed task with generated images."""

    images = required([lambda: MediaUrl])
