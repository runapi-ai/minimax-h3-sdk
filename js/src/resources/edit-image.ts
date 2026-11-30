import type { HttpClient, PollingOptions, RequestOptions } from '@runapi.ai/core';
import { compactParams } from '@runapi.ai/core';
import { pollUntilComplete } from '@runapi.ai/core/internal';
import type {
  CompletedMiniMaxH3ImageResponse,
  MiniMaxH3EditImageParams,
  MiniMaxH3ImageResponse,
  TaskCreateResponse,
} from '../types';

const ENDPOINT = '/api/v1/minimax_h3/edit_image';

export class EditImage {
  constructor(private readonly http: HttpClient) {}

  async run(
    params: MiniMaxH3EditImageParams,
    options?: RequestOptions & PollingOptions
  ): Promise<CompletedMiniMaxH3ImageResponse> {
    const { id } = await this.create(params, options);
    return pollUntilComplete<MiniMaxH3ImageResponse>(() => this.get(id, options), {
      maxWaitMs: options?.maxWaitMs,
      pollIntervalMs: options?.pollIntervalMs,
    }) as Promise<CompletedMiniMaxH3ImageResponse>;
  }

  async create(params: MiniMaxH3EditImageParams, options?: RequestOptions): Promise<TaskCreateResponse> {
    const body = compactParams(params);
    return this.http.request<TaskCreateResponse>('POST', ENDPOINT, { body, ...options });
  }

  async get(id: string, options?: RequestOptions): Promise<MiniMaxH3ImageResponse> {
    return this.http.request<MiniMaxH3ImageResponse>('GET', `${ENDPOINT}/${id}`, options ?? {});
  }
}
