import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entryModelInternalSchema, entryModelSchema, type EntryModel } from "./entry-model.js";

export type FinderExclusionCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  /**
   * Affiliates you already work with, so Discover never offers them. A YouTube `@handle` is counted
   * as `unresolved`: send the channel id.
   */
  entries: EntryModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderExclusionCreateProperties: s.Shape<FinderExclusionCreate> = {
  brandId: s.optional(s.string()),
  entries: s.array(s.lazy(() => entryModelInternalSchema)),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderExclusionCreateInternalSchema: Schema<FinderExclusionCreate> =
  s.object<FinderExclusionCreate>(finderExclusionCreateProperties, { additionalProperties: s.json() });

export const finderExclusionCreateSchema: Schema<FinderExclusionCreate> = s.lazySchema(() =>
  s.object<FinderExclusionCreate>(
    {
      ...finderExclusionCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      entries: s.array(s.lazy(() => entryModelSchema)).check(s.minLength(1), s.maxLength(5000)),
    },
    { additionalProperties: s.json() },
  ),
);
