import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { profileInternalSchema, profileSchema, type Profile } from "./profile.js";

export type FinderCloneSearchCreate = {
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
  /**
   * The profile to search on, edited or as `clone-profile` wrote it. Leave it out and the creators
   * are read again first, which costs nothing.
   */
  profile?: Profile;
  /** ISO 3166-1 alpha-2, like GB or US */
  country: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderCloneSearchCreateProperties: s.Shape<FinderCloneSearchCreate> = {
  brandId: s.optional(s.string()),
  seeds: s.optional(s.array(s.string())),
  prospectIds: s.optional(s.array(s.string())),
  profile: s.optional(s.lazy(() => profileInternalSchema)),
  country: s.string(),
  _keysMap: {
    brandId: "brand_id",
    prospectIds: "prospect_ids",
  },
};

export const finderCloneSearchCreateInternalSchema: Schema<FinderCloneSearchCreate> =
  s.object<FinderCloneSearchCreate>(finderCloneSearchCreateProperties, { additionalProperties: s.json() });

export const finderCloneSearchCreateSchema: Schema<FinderCloneSearchCreate> = s.lazySchema(() =>
  s.object<FinderCloneSearchCreate>(
    {
      ...finderCloneSearchCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      seeds: s.optional(s.array(s.string().check(s.maxLength(500))).check(s.maxLength(20))),
      prospectIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?fdi_"))).check(s.maxLength(10))),
      profile: s.optional(s.lazy(() => profileSchema)),
      country: s.string().check(s.minLength(2), s.maxLength(2)),
    },
    { additionalProperties: s.json() },
  ),
);
