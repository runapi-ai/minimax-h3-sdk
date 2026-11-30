from runapi.minimax_h3 import MiniMaxH3Client


class FakeHttp:
    def __init__(self, response=None):
        self.response = response or {"id": "task_1", "status": "pending"}
        self.calls = []

    def request(self, method, path, body=None, options=None):
        self.calls.append((method, path, body))
        return self.response


def test_posts_reference_media_through_text_to_video():
    fake = FakeHttp()
    client = MiniMaxH3Client(api_key="k", http_client=fake)
    client.text_to_video.create(
        model="minimax-h3",
        prompt="Continue the performance",
        reference_image_urls=["https://cdn.runapi.ai/public/samples/image.jpg"],
        reference_audio_urls=["https://cdn.runapi.ai/public/samples/voice.mp3"],
        aspect_ratio="adaptive",
    )
    assert fake.calls == [("post", "/api/v1/minimax_h3/text_to_video", {
        "model": "minimax-h3",
        "prompt": "Continue the performance",
        "reference_image_urls": ["https://cdn.runapi.ai/public/samples/image.jpg"],
        "reference_audio_urls": ["https://cdn.runapi.ai/public/samples/voice.mp3"],
        "aspect_ratio": "adaptive",
    })]


def test_posts_last_frame_only_through_image_to_video():
    fake = FakeHttp()
    client = MiniMaxH3Client(api_key="k", http_client=fake)
    client.image_to_video.create(
        model="minimax-h3", prompt="Animate", last_frame_image_url="https://cdn.runapi.ai/public/samples/image.jpg"
    )
    assert fake.calls[0][1] == "/api/v1/minimax_h3/image_to_video"


def test_text_to_image_request_and_image_response():
    fake = FakeHttp()
    client = MiniMaxH3Client(api_key="k", http_client=fake)
    params = {"model": "minimax-h3", "prompt": "A landscape", "enable_prompt_expansion": False, "seed": 0}
    created = client.text_to_image.create(**params)
    assert created.id == "task_1"
    assert fake.calls == [("post", "/api/v1/minimax_h3/text_to_image", params)]
    fake.response = {"id": "task_1", "status": "completed", "images": [{"url": "https://file.runapi.ai/image.png"}]}
    result = client.text_to_image.get(created.id)
    assert fake.calls[-1] == ("get", "/api/v1/minimax_h3/text_to_image/task_1", None)
    assert result.images[0].url == "https://file.runapi.ai/image.png"


def test_edit_image_request_and_image_response():
    fake = FakeHttp()
    client = MiniMaxH3Client(api_key="k", http_client=fake)
    params = {"model": "minimax-h3", "prompt": "A landscape", "enable_prompt_expansion": False, "seed": 0, "source_image_urls": ["https://cdn.runapi.ai/public/samples/image.jpg"]}
    created = client.edit_image.create(**params)
    assert created.id == "task_1"
    assert fake.calls == [("post", "/api/v1/minimax_h3/edit_image", params)]
    fake.response = {"id": "task_1", "status": "completed", "images": [{"url": "https://file.runapi.ai/image.png"}]}
    result = client.edit_image.get(created.id)
    assert fake.calls[-1] == ("get", "/api/v1/minimax_h3/edit_image/task_1", None)
    assert result.images[0].url == "https://file.runapi.ai/image.png"
