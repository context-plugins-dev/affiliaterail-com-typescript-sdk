import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindSearch = {
  Email: "email",
  Search: "search",
} as const;
export type KindSearch = (typeof KindSearch)[keyof typeof KindSearch] | (string & {});

export const kindSearchSchema: EnumSchema<KindSearch> = s.enumOf<KindSearch>(KindSearch);
