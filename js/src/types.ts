import type { AsyncTaskStatus, TaskResponse } from '@runapi.ai/core';

export type MiniMaxH3Model = 'minimax-h3';
export type MiniMaxH3DurationSeconds = 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
export type MiniMaxH3OutputResolution = '768p' | '2k';
export type MiniMaxH3AspectRatio = 'adaptive' | '21:9' | '16:9' | '4:3' | '1:1' | '3:4' | '9:16';

interface TaskCommonParams {
  model: MiniMaxH3Model;
  prompt: string;
  duration_seconds?: MiniMaxH3DurationSeconds;
  output_resolution?: MiniMaxH3OutputResolution;
  callback_url?: string;
}

export interface MiniMaxH3TextToVideoParams extends TaskCommonParams {
  aspect_ratio?: MiniMaxH3AspectRatio;
  reference_image_urls?: string[];
  reference_video_urls?: string[];
  reference_audio_urls?: string[];
}

export interface MiniMaxH3ImageToVideoParams extends TaskCommonParams {
  first_frame_image_url?: string;
  last_frame_image_url?: string;
}

export interface TaskCreateResponse {
  id: string;
}

export interface MediaUrl {
  url: string;
}

export interface MiniMaxH3VideoResponse extends TaskResponse {
  id: string;
  status: AsyncTaskStatus;
  videos?: MediaUrl[];
  error?: string;
  [key: string]: unknown;
}

export type CompletedMiniMaxH3VideoResponse = MiniMaxH3VideoResponse & {
  status: 'completed';
  videos: MediaUrl[];
};

export interface MiniMaxH3TextToImageParams {
  model: MiniMaxH3Model;
  prompt: string;
  output_resolution?: '1k' | '2k' | '4k';
  aspect_ratio?: 'auto' | '1:1' | '5:4' | '4:3' | '3:2' | '16:9' | '21:9' | '4:5' | '3:4' | '2:3' | '9:16';
  enable_prompt_expansion?: boolean;
  output_format?: 'png' | 'jpeg';
  width?: number;
  height?: number;
  seed?: number;
  callback_url?: string;
}

export interface MiniMaxH3EditImageParams extends MiniMaxH3TextToImageParams {
  source_image_urls: string[];
}

export interface MiniMaxH3ImageResponse extends TaskResponse {
  id: string;
  status: AsyncTaskStatus;
  images?: MediaUrl[];
  error?: string;
  [key: string]: unknown;
}

export type CompletedMiniMaxH3ImageResponse = MiniMaxH3ImageResponse & {
  status: 'completed';
  images: MediaUrl[];
};
