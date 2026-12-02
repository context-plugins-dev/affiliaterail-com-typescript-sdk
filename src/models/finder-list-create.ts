import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderListCreate = {
  /** Which brand. Defaults to the organization's oldest. */
  brandId?: string;
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderListCreateProperties: s.Shape<FinderListCreate> = {
  brandId: s.optional(s.string()),
  name: s.string(),
  _keysMap: {
    brandId: "brand_id",
  },
};

export const finderListCreateInternalSchema: Schema<FinderListCreate> = s.object<FinderListCreate>(
  finderListCreateProperties,
  { additionalProperties: s.json() },
);

export const finderListCreateSchema: Schema<FinderListCreate> = s.lazySchema(() =>
  s.object<FinderListCreate>(
    {
      ...finderListCreateProperties,
      brandId: s.optional(s.string().check(s.pattern("^(sample_)?fbr_"))),
      name: s.string().check(s.minLength(1), s.maxLength(60)),
    },
    { additionalProperties: s.json() },
  ),
);
