# MiniMax H3 API Ruby SDK for RunAPI

Use `runapi-minimax-h3` for MiniMax H3 video tasks in Ruby.

```bash
gem install runapi-minimax-h3
```

```ruby
require "runapi/minimax_h3"

client = RunApi::MiniMaxH3::Client.new
result = client.text_to_video.run(
  model: "minimax-h3",
  prompt: "A cinematic tracking shot through a rain-soaked city",
  aspect_ratio: "16:9"
)
puts result.videos.first.url
```

Use `text_to_video` for prompt-only or reference-media generation. Use `image_to_video` with a first frame, last frame, or both. Each resource provides `create`, `get`, and `run`.

- [Model reference](https://runapi.ai/models/minimax-h3)
- [API reference](https://runapi.ai/docs/api/minimax-h3/text-to-video)
- [Pricing and rate limits](https://runapi.ai/models/minimax-h3#family-pricing)

Use `textToImage` / `text_to_image` for image generation and `editImage` / `edit_image` for editing with `source_image_urls`. In Go these resources are `TextToImage` and `EditImage`. Each provides `create`, `get`, and `run` with typed `images` results. Custom dimensions use `width` and `height` together, omitting `output_resolution` and `aspect_ratio`.

Licensed under the Apache License, Version 2.0.
