package ai.runapi.minimaxh3.types;

import com.fasterxml.jackson.annotation.JsonCreator;

/** Model slug for TextToImage operations. */
public final class TextToImageModel extends Minimaxh3Value {
  /** minimax-h3 model slug. */
  public static final TextToImageModel MINIMAX_H3 = new TextToImageModel("minimax-h3");

  /** Creates a model value from a literal model slug. */
  @JsonCreator
  public TextToImageModel(String value) {
    super(value);
  }
}
