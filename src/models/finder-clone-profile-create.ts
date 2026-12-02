import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderCloneProfileCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  /**
   * Links to creators you already rate, one per item: a website, a YouTube channel, an Instagram or
   * TikTok profile, a newsletter or a podcast. A bare `@name` is refused, because it could be
   * anyone on three platforms.
   */
  seeds?: string[];
  /** Or pick them from your own prospects. Ten creators at most, pasted and picked together. */
  prospectIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCloneProfileCreateProperties: s.Shape<FinderCloneProfileCreate> = {
  brandId: s.optional(s.string()),
  seeds: s.optional(s.array(s.string())),
  prospectIds: s.optional(s.array(s.string())),
  _keysMap: {
    brandId: "brand_id",
    prospectIds: "prospect_ids",
  },
};

export const finderCloneProfileCreateInternalSchema: Schema<FinderCloneProfileCreate> =
  s.object<FinderCloneProfileCreate>(finderCloneProfileCreateProperties, { additionalProperties: s.json() });

export const finderCloneProfileCreateSchema: Schema<FinderCloneProfileCreate> = s.lazySchema(() =>
  s.object<FinderCloneProfileCreate>(
    {
      ...finderCloneProfileCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      seeds: s.optional(s.array(s.string().check(s.maxLength(500))).check(s.maxLength(20))),
      prospectIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.maxLength(10))),
    },
    { additionalProperties: s.json() },
  ),
);
