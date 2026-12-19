import { constructionExamplePresenter } from "../construction-format";
import { adapter } from "./adapter";

export const presentExample = constructionExamplePresenter(
  adapter,
  2,
  "earthwork-volume.answer.unit",
);
