import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Verdict = {
  Recommended: "recommended",
  YesButExpensive: "yes_but_expensive",
  Overpriced: "overpriced",
  MaybeLater: "maybe_later",
  NotRecommended: "not_recommended",
} as const;
export type Verdict = (typeof Verdict)[keyof typeof Verdict] | (string & {});

export const verdictSchema: EnumSchema<Verdict> = s.enumOf<Verdict>(Verdict);
