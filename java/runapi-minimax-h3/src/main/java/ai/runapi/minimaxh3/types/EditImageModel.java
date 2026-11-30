package ai.runapi.minimaxh3.types;

import com.fasterxml.jackson.annotation.JsonCreator;

/** Model slug for EditImage operations. */
public final class EditImageModel extends Minimaxh3Value {
  /** minimax-h3 model slug. */
  public static final EditImageModel MINIMAX_H3 = new EditImageModel("minimax-h3");

  /** Creates a model value from a literal model slug. */
  @JsonCreator
  public EditImageModel(String value) {
    super(value);
  }
}
