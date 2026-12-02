import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderList = {
  /** Prefixed id (`fls_…`) */
  id: string;
  /** @default "finder_list" */
  object?: "finder_list";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  name: string;
  colour: string | null;
  /** Saved, visible prospects on the list */
  count: number;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderListProperties: s.Shape<FinderList> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_list"), "finder_list"),
  brandId: s.string(),
  name: s.string(),
  colour: s.nullable(s.string()),
  count: s.int(),
  createdAt: s.dateTime(),
  _keysMap: {
    brandId: "brand_id",
    createdAt: "created_at",
  },
};

export const finderListInternalSchema: Schema<FinderList> = s.object<FinderList>(finderListProperties, {
  additionalProperties: s.json(),
});

export const finderListSchema: Schema<FinderList> = s.lazySchema(() =>
  s.object<FinderList>(
    {
      ...finderListProperties,
      id: s.string().check(s.pattern("^(sample_)?fls_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
