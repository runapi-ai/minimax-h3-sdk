package minimaxh3

import (
	"context"
	"encoding/json"
	"testing"

	"github.com/runapi-ai/core-sdk/go/core"
)

type stubHTTPClient struct {
	method, path string
	body         any
	response     json.RawMessage
}

func (s *stubHTTPClient) Request(_ context.Context, method, path string, opts *core.HTTPRequestOptions) (json.RawMessage, error) {
	s.method, s.path = method, path
	if opts != nil {
		s.body = opts.Body
	}
	if s.response != nil {
		return s.response, nil
	}
	return json.RawMessage(`{"id":"task_123","status":"processing"}`), nil
}

func TestTextToVideoCreateWithReferences(t *testing.T) {
	stub := &stubHTTPClient{}
	client := NewClientWithHTTP(stub)
	_, err := client.TextToVideo.Create(context.Background(), TextToVideoParams{Model: ModelMiniMaxH3, Prompt: "Continue the performance", ReferenceImageURLs: []string{"https://cdn.runapi.ai/public/samples/image.jpg"}, ReferenceAudioURLs: []string{"https://cdn.runapi.ai/public/samples/voice.mp3"}, AspectRatio: "adaptive"})
	if err != nil {
		t.Fatal(err)
	}
	if stub.method != "POST" || stub.path != textToVideoPath {
		t.Fatalf("unexpected request: %s %s", stub.method, stub.path)
	}
	body := stub.body.(map[string]any)
	if body["model"] != "minimax-h3" {
		t.Fatalf("unexpected model: %v", body["model"])
	}
}

func TestImageToVideoCreateWithLastFrameOnly(t *testing.T) {
	stub := &stubHTTPClient{}
	client := NewClientWithHTTP(stub)
	_, err := client.ImageToVideo.Create(context.Background(), ImageToVideoParams{Model: ModelMiniMaxH3, Prompt: "Animate the scene", LastFrameImageURL: "https://cdn.runapi.ai/public/samples/image.jpg"})
	if err != nil {
		t.Fatal(err)
	}
	if stub.path != imageToVideoPath {
		t.Fatalf("unexpected path: %s", stub.path)
	}
}

func TestTextToImageCreateAndGet(t *testing.T) {
	stub := &stubHTTPClient{}
	client := NewClientWithHTTP(stub)
	expansion, seed := false, 0
	created, err := client.TextToImage.Create(context.Background(), TextToImageParams{Model: ModelMiniMaxH3, Prompt: "A landscape", EnablePromptExpansion: &expansion, Seed: &seed})
	if err != nil {
		t.Fatal(err)
	}
	if created.ID != "task_123" || stub.method != "POST" || stub.path != "/api/v1/minimax_h3/text_to_image" {
		t.Fatalf("unexpected create: %v %s %s", created, stub.method, stub.path)
	}
	body := stub.body.(map[string]any)
	if body["enable_prompt_expansion"] != false || body["seed"] != float64(0) {
		t.Fatalf("lost false or zero: %v", body)
	}
	stub.response = json.RawMessage(`{"id":"task_123","status":"completed","images":[{"url":"https://file.runapi.ai/image.png"}]}`)
	result, err := client.TextToImage.Get(context.Background(), created.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stub.method != "GET" || stub.path != "/api/v1/minimax_h3/text_to_image/task_123" || len(result.Images) != 1 || result.Images[0].URL != "https://file.runapi.ai/image.png" {
		t.Fatalf("unexpected image result: %v %s", result, stub.path)
	}
}

func TestEditImageCreateAndGet(t *testing.T) {
	stub := &stubHTTPClient{}
	client := NewClientWithHTTP(stub)
	expansion, seed := false, 0
	created, err := client.EditImage.Create(context.Background(), EditImageParams{Model: ModelMiniMaxH3, Prompt: "A landscape", EnablePromptExpansion: &expansion, Seed: &seed, SourceImageURLs: []string{"https://cdn.runapi.ai/public/samples/image.jpg"}})
	if err != nil {
		t.Fatal(err)
	}
	if created.ID != "task_123" || stub.method != "POST" || stub.path != "/api/v1/minimax_h3/edit_image" {
		t.Fatalf("unexpected create: %v %s %s", created, stub.method, stub.path)
	}
	body := stub.body.(map[string]any)
	if body["enable_prompt_expansion"] != false || body["seed"] != float64(0) {
		t.Fatalf("lost false or zero: %v", body)
	}
	stub.response = json.RawMessage(`{"id":"task_123","status":"completed","images":[{"url":"https://file.runapi.ai/image.png"}]}`)
	result, err := client.EditImage.Get(context.Background(), created.ID)
	if err != nil {
		t.Fatal(err)
	}
	if stub.method != "GET" || stub.path != "/api/v1/minimax_h3/edit_image/task_123" || len(result.Images) != 1 || result.Images[0].URL != "https://file.runapi.ai/image.png" {
		t.Fatalf("unexpected image result: %v %s", result, stub.path)
	}
}
