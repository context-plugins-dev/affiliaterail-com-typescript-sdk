import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { state1Schema, type State1 } from "./state1.js";
import { type2Schema, type Type2 } from "./type2.js";

export type FinderSearch = {
  /** Prefixed id (`fsc_…`) */
  id: string;
  /** @default "finder_search" */
  object?: "finder_search";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  type: Type2;
  /**
   * What was searched: the topic, the competitor's domain or handle, the YouTube channel, or for
   * `clone` the creators it started from
   */
  seed: string;
  /** Topic and clone searches only */
  country: string | null;
  /** What the app calls it in Recent searches */
  label: string;
  state: State1;
  found: number;
  error: string | null;
  /** True when the search failed and its credit came back */
  creditRefunded: boolean;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  finishedAt: Date | null;
  livemode: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSearchProperties: s.Shape<FinderSearch> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_search"), "finder_search"),
  brandId: s.string(),
  type: type2Schema,
  seed: s.string(),
  country: s.nullable(s.string()),
  label: s.string(),
  state: state1Schema,
  found: s.int(),
  error: s.nullable(s.string()),
  creditRefunded: s.boolean(),
  createdAt: s.dateTime(),
  finishedAt: s.nullable(s.dateTime()),
  livemode: s.boolean(),
  _keysMap: {
    brandId: "brand_id",
    creditRefunded: "credit_refunded",
    createdAt: "created_at",
    finishedAt: "finished_at",
  },
};

export const finderSearchInternalSchema: Schema<FinderSearch> = s.object<FinderSearch>(
  finderSearchProperties,
  { additionalProperties: s.json() },
);

export const finderSearchSchema: Schema<FinderSearch> = s.lazySchema(() =>
  s.object<FinderSearch>(
    {
      ...finderSearchProperties,
      id: s.string().check(s.pattern("^(sample_)?fsc_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
