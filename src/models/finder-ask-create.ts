import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderAskCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  /**
   * What you want, in plain words. For example: UK bloggers who write about baby sleep and already
   * work with my rivals
   */
  question: string;
  /** How many matches to return, 1 to 25 @default 10 */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderAskCreateProperties: s.Shape<FinderAskCreate> = {
  brandId: s.optional(s.string()),
  question: s.string(),
  limit: s.defaulted(s.int(), 10),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderAskCreateInternalSchema: Schema<FinderAskCreate> = s.object<FinderAskCreate>(
  finderAskCreateProperties,
  { additionalProperties: s.json() },
);

export const finderAskCreateSchema: Schema<FinderAskCreate> = s.lazySchema(() =>
  s.object<FinderAskCreate>(
    {
      ...finderAskCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      question: s.string().check(s.minLength(1), s.maxLength(400)),
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(25)), 10),
    },
    { additionalProperties: s.json() },
  ),
);
