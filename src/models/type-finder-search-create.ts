import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `topic`: who writes about a subject. `competitor`: who promotes a competitor. `lookalike`:
 * YouTube channels like one you name.
 */
export const TypeFinderSearchCreate = {
  Topic: "topic",
  Competitor: "competitor",
  Lookalike: "lookalike",
} as const;
export type TypeFinderSearchCreate =
  | (typeof TypeFinderSearchCreate)[keyof typeof TypeFinderSearchCreate]
  | (string & {});

export const typeFinderSearchCreateSchema: EnumSchema<TypeFinderSearchCreate> =
  s.enumOf<TypeFinderSearchCreate>(TypeFinderSearchCreate);
