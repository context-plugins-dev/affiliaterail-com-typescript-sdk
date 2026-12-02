import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { competitorInternalSchema, competitorSchema, type Competitor } from "./competitor.js";
import {
  finderTargetingInternalSchema,
  finderTargetingSchema,
  type FinderTargeting,
} from "./finder-targeting.js";

export type FinderBrandUpdate = {
  summary?: string;
  country?: string;
  language?: string;
  /** Replaces the list. At most 10. */
  competitors?: Competitor[];
  /** Replaces the list. At most 20. */
  keywords?: string[];
  /** Replaces the list. At most 20. */
  hashtags?: string[];
  targeting?: FinderTargeting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderBrandUpdateProperties: s.Shape<FinderBrandUpdate> = {
  summary: s.optional(s.string()),
  country: s.optional(s.string()),
  language: s.optional(s.string()),
  competitors: s.optional(s.array(s.lazy(() => competitorInternalSchema))),
  keywords: s.optional(s.array(s.string())),
  hashtags: s.optional(s.array(s.string())),
  targeting: s.optional(s.lazy(() => finderTargetingInternalSchema)),
};

export const finderBrandUpdateInternalSchema: Schema<FinderBrandUpdate> = s.object<FinderBrandUpdate>(
  finderBrandUpdateProperties,
  { additionalProperties: s.json() },
);

export const finderBrandUpdateSchema: Schema<FinderBrandUpdate> = s.lazySchema(() =>
  s.object<FinderBrandUpdate>(
    {
      ...finderBrandUpdateProperties,
      summary: s.optional(s.string().check(s.minLength(1), s.maxLength(1200))),
      country: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      language: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      competitors: s.optional(s.array(s.lazy(() => competitorSchema)).check(s.maxLength(10))),
      keywords: s.optional(s.array(s.string().check(s.minLength(1), s.maxLength(80))).check(s.maxLength(20))),
      hashtags: s.optional(s.array(s.string().check(s.minLength(1), s.maxLength(80))).check(s.maxLength(20))),
      targeting: s.optional(s.lazy(() => finderTargetingSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
