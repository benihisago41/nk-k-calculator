import { constructionExamplePresenter } from "../construction-format";
import { adapter } from "./adapter";

export const presentExample = constructionExamplePresenter(
  adapter,
  2,
  "steel-weight.answer.unit",
);
