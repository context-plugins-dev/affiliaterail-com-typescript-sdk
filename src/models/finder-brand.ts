import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderCompetitorSchema, type FinderCompetitor } from "./finder-competitor.js";
import {
  finderTargetingInternalSchema,
  finderTargetingSchema,
  type FinderTargeting,
} from "./finder-targeting.js";

export type FinderBrand = {
  /** Prefixed id (`fbr_…`) */
  id: string;
  /** @default "finder_brand" */
  object?: "finder_brand";
  domain: string;
  name: string;
  country: string;
  language: string;
  summary: string;
  competitors: FinderCompetitor[];
  keywords: string[];
  hashtags: string[];
  targeting: FinderTargeting;
  /** ISO-8601, UTC */
  onboardingCompletedAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderBrandProperties: s.Shape<FinderBrand> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_brand"), "finder_brand"),
  domain: s.string(),
  name: s.string(),
  country: s.string(),
  language: s.string(),
  summary: s.string(),
  competitors: s.array(s.lazy(() => finderCompetitorSchema)),
  keywords: s.array(s.string()),
  hashtags: s.array(s.string()),
  targeting: finderTargetingInternalSchema,
  onboardingCompletedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    onboardingCompletedAt: "onboarding_completed_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const finderBrandInternalSchema: Schema<FinderBrand> = s.object<FinderBrand>(finderBrandProperties, {
  additionalProperties: s.json(),
});

export const finderBrandSchema: Schema<FinderBrand> = s.lazySchema(() =>
  s.object<FinderBrand>(
    {
      ...finderBrandProperties,
      id: s.string().check(s.pattern("^(sample_)?fbr_")),
      country: s.string().check(s.minLength(2), s.maxLength(2)),
      targeting: finderTargetingSchema,
    },
    { additionalProperties: s.json() },
  ),
);
