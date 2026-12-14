import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFinderSearchCreateSchema, type TypeFinderSearchCreate } from "./type-finder-search-create.js";

export type FinderSearchCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  /**
   * `topic`: who writes about a subject. `competitor`: who promotes a competitor. `lookalike`:
   * YouTube channels like one you name.
   */
  type: TypeFinderSearchCreate;
  /**
   * The topic (3 to 80 characters), the competitor's domain or YouTube handle, or a YouTube
   * channel, handle or video link
   */
  seed: string;
  /** ISO 3166-1 alpha-2. Required for `topic`. */
  country?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSearchCreateProperties: s.Shape<FinderSearchCreate> = {
  brandId: s.optional(s.string()),
  type: typeFinderSearchCreateSchema,
  seed: s.string(),
  country: s.optional(s.string()),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderSearchCreateInternalSchema: Schema<FinderSearchCreate> = s.object<FinderSearchCreate>(
  finderSearchCreateProperties,
  { additionalProperties: s.json() },
);

export const finderSearchCreateSchema: Schema<FinderSearchCreate> = s.lazySchema(() =>
  s.object<FinderSearchCreate>(
    {
      ...finderSearchCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      seed: s.string().check(s.minLength(1), s.maxLength(300)),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
    },
    { additionalProperties: s.json() },
  ),
);
