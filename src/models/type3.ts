import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `topic`: who writes about a subject. `competitor`: who promotes a competitor. `lookalike`:
 * YouTube channels like one you name.
 */
export const Type3 = {
  Topic: "topic",
  Competitor: "competitor",
  Lookalike: "lookalike",
} as const;
export type Type3 = (typeof Type3)[keyof typeof Type3] | (string & {});

export const type3Schema: EnumSchema<Type3> = s.enumOf<Type3>(Type3);
