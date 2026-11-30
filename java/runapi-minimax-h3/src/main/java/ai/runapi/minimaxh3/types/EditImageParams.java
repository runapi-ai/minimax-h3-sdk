package ai.runapi.minimaxh3.types;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Parameters for edit image requests. */
public final class EditImageParams {
  private final String model;
  private final String prompt;
  private final String outputResolution;
  private final String aspectRatio;
  private final Boolean enablePromptExpansion;
  private final String outputFormat;
  private final Integer width;
  private final Integer height;
  private final Integer seed;
  private final String callbackUrl;
  private final List<String> sourceImageUrls;

  private EditImageParams(Builder builder) {
    this.model = builder.model;
    this.prompt = builder.prompt;
    this.outputResolution = builder.outputResolution;
    this.aspectRatio = builder.aspectRatio;
    this.enablePromptExpansion = builder.enablePromptExpansion;
    this.outputFormat = builder.outputFormat;
    this.width = builder.width;
    this.height = builder.height;
    this.seed = builder.seed;
    this.callbackUrl = builder.callbackUrl;
    this.sourceImageUrls = Minimaxh3ParamUtils.strings(builder.sourceImageUrls);
  }

  public static Builder builder() { return new Builder(); }

  public String action() { return "minimax-h3/edit-image"; }

  public Map<String, Object> toMap() {
    Map<String, Object> raw = new LinkedHashMap<String, Object>();
    raw.put("model", Minimaxh3ParamUtils.wireValue(model));
    raw.put("prompt", Minimaxh3ParamUtils.wireValue(prompt));
    raw.put("output_resolution", Minimaxh3ParamUtils.wireValue(outputResolution));
    raw.put("aspect_ratio", Minimaxh3ParamUtils.wireValue(aspectRatio));
    raw.put("enable_prompt_expansion", Minimaxh3ParamUtils.wireValue(enablePromptExpansion));
    raw.put("output_format", Minimaxh3ParamUtils.wireValue(outputFormat));
    raw.put("width", Minimaxh3ParamUtils.wireValue(width));
    raw.put("height", Minimaxh3ParamUtils.wireValue(height));
    raw.put("seed", Minimaxh3ParamUtils.wireValue(seed));
    raw.put("callback_url", Minimaxh3ParamUtils.wireValue(callbackUrl));
    raw.put("source_image_urls", Minimaxh3ParamUtils.wireValue(sourceImageUrls));
    return Minimaxh3ParamUtils.compact(raw);
  }

  public static final class Builder {
    private String model;
    private String prompt;
    private String outputResolution;
    private String aspectRatio;
    private Boolean enablePromptExpansion;
    private String outputFormat;
    private Integer width;
    private Integer height;
    private Integer seed;
    private String callbackUrl;
    private List<String> sourceImageUrls;

    private Builder() {}

    public Builder model(EditImageModel value) { this.model = value.value(); return this; }

    public Builder model(String value) { this.model = value; return this; }
    public Builder prompt(String value) { this.prompt = value; return this; }
    public Builder outputResolution(String value) { this.outputResolution = value; return this; }
    public Builder aspectRatio(String value) { this.aspectRatio = value; return this; }
    public Builder enablePromptExpansion(Boolean value) { this.enablePromptExpansion = value; return this; }
    public Builder outputFormat(String value) { this.outputFormat = value; return this; }
    public Builder width(Integer value) { this.width = value; return this; }
    public Builder height(Integer value) { this.height = value; return this; }
    public Builder seed(Integer value) { this.seed = value; return this; }
    public Builder callbackUrl(String value) { this.callbackUrl = value; return this; }
    public Builder sourceImageUrls(List<String> value) { this.sourceImageUrls = value; return this; }

    public EditImageParams build() { return new EditImageParams(this); }
  }
}
