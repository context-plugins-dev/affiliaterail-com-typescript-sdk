import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderSegment = {
  /** Prefixed id (`fseg_…`) */
  id: string;
  /** @default "finder_segment" */
  object?: "finder_segment";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  name: string;
  /** pink, sky, lilac, mint or coral */
  colour: string | null;
  /**
   * The saved filter, as the app stores it. Null when it no longer reads, and then the segment
   * matches nobody.
   */
  filter: Record<string, unknown> | null;
  /** Saved prospects in it now */
  count: number;
  /** How many of them have an email address */
  withEmail: number;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSegmentProperties: s.Shape<FinderSegment> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_segment"), "finder_segment"),
  brandId: s.string(),
  name: s.string(),
  colour: s.nullable(s.string()),
  filter: s.nullable(s.record(s.string(), s.unknown())),
  count: s.int(),
  withEmail: s.int(),
  createdAt: s.dateTime(),
  _keysMap: {
    brandId: "brand_id",
    withEmail: "with_email",
    createdAt: "created_at",
  },
};

export const finderSegmentInternalSchema: Schema<FinderSegment> = s.object<FinderSegment>(
  finderSegmentProperties,
  { additionalProperties: s.json() },
);

export const finderSegmentSchema: Schema<FinderSegment> = s.lazySchema(() =>
  s.object<FinderSegment>(
    {
      ...finderSegmentProperties,
      id: s.string().check(s.pattern("^(sample_)?fseg_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
