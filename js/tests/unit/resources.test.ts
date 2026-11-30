import { TextToImage } from '../../src/resources/text-to-image';
import { EditImage } from '../../src/resources/edit-image';
import type { MiniMaxH3EditImageParams } from '../../src/types';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { HttpClient } from '@runapi.ai/core';
import { TextToVideo } from '../../src/resources/text-to-video';
import { ImageToVideo } from '../../src/resources/image-to-video';

describe('MiniMax H3 resources', () => {
  const mockHttp: HttpClient = { request: vi.fn() };

  beforeEach(() => vi.clearAllMocks());

  it('creates reference-to-video through the text-to-video endpoint', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({ id: 'task-1' });

    await new TextToVideo(mockHttp).create({
      model: 'minimax-h3',
      prompt: 'Carry the character and voice into a new scene',
      reference_image_urls: ['https://cdn.runapi.ai/public/samples/image.jpg'],
      reference_audio_urls: ['https://cdn.runapi.ai/public/samples/voice.mp3'],
      aspect_ratio: 'adaptive',
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/minimax_h3/text_to_video', {
      body: {
        model: 'minimax-h3',
        prompt: 'Carry the character and voice into a new scene',
        reference_image_urls: ['https://cdn.runapi.ai/public/samples/image.jpg'],
        reference_audio_urls: ['https://cdn.runapi.ai/public/samples/voice.mp3'],
        aspect_ratio: 'adaptive',
      },
    });
  });

  it('creates image-to-video with first and last frames', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({ id: 'task-2' });

    await new ImageToVideo(mockHttp).create({
      model: 'minimax-h3',
      prompt: 'Move smoothly between the supplied frames',
      first_frame_image_url: 'https://cdn.runapi.ai/public/samples/image.jpg',
      last_frame_image_url: 'https://cdn.runapi.ai/public/samples/portrait.jpg',
      duration_seconds: 8,
      output_resolution: '2k',
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/minimax_h3/image_to_video', {
      body: {
        model: 'minimax-h3',
        prompt: 'Move smoothly between the supplied frames',
        first_frame_image_url: 'https://cdn.runapi.ai/public/samples/image.jpg',
        last_frame_image_url: 'https://cdn.runapi.ai/public/samples/portrait.jpg',
        duration_seconds: 8,
        output_resolution: '2k',
      },
    });
  });
});


describe.each([{ endpoint: 'text_to_image', Resource: TextToImage }, { endpoint: 'edit_image', Resource: EditImage }])('$endpoint image resource', ({ endpoint, Resource }) => {
  it('posts the image request and polls a typed image result', async () => {
    const request = vi.fn()
      .mockResolvedValueOnce({ id: 'image-1' })
      .mockResolvedValueOnce({ id: 'image-1', status: 'completed', images: [{ url: 'https://file.runapi.ai/image.png' }] });
    const resource = new Resource({ request });
    const params: MiniMaxH3EditImageParams = { model: 'minimax-h3', prompt: 'A painted landscape', enable_prompt_expansion: false, seed: 0, source_image_urls: ['https://cdn.runapi.ai/public/samples/image.jpg'] };
    const response = await resource.run(params, { pollIntervalMs: 1 });
    expect(request).toHaveBeenNthCalledWith(1, 'POST', `/api/v1/minimax_h3/${endpoint}`, expect.objectContaining({ body: params }));
    expect(request).toHaveBeenNthCalledWith(2, 'GET', `/api/v1/minimax_h3/${endpoint}/image-1`, expect.anything());
    expect(response.images).toEqual([{ url: 'https://file.runapi.ai/image.png' }]);
  });
});
