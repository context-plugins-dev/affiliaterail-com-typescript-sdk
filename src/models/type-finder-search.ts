import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeFinderSearch = {
  Topic: "topic",
  Competitor: "competitor",
  Lookalike: "lookalike",
  Clone: "clone",
} as const;
export type TypeFinderSearch = (typeof TypeFinderSearch)[keyof typeof TypeFinderSearch] | (string & {});

export const typeFinderSearchSchema: EnumSchema<TypeFinderSearch> =
  s.enumOf<TypeFinderSearch>(TypeFinderSearch);
