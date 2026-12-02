import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kindAffiliaterailComRecruitAffiliatesAiApiSchema,
  type KindAffiliaterailComRecruitAffiliatesAiApi,
} from "./kind-affiliaterail-com-recruit-affiliates-ai-api.js";

export type FinderExclusion = {
  /** Prefixed id (`fex_…`) */
  id: string;
  /** @default "finder_exclusion" */
  object?: "finder_exclusion";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  kind: KindAffiliaterailComRecruitAffiliatesAiApi;
  value: string;
  source: string;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderExclusionProperties: s.Shape<FinderExclusion> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_exclusion"), "finder_exclusion"),
  brandId: s.string(),
  kind: kindAffiliaterailComRecruitAffiliatesAiApiSchema,
  value: s.string(),
  source: s.string(),
  createdAt: s.dateTime(),
  _keysMap: {
    brandId: "brand_id",
    createdAt: "created_at",
  },
};

export const finderExclusionInternalSchema: Schema<FinderExclusion> = s.object<FinderExclusion>(
  finderExclusionProperties,
  { additionalProperties: s.json() },
);

export const finderExclusionSchema: Schema<FinderExclusion> = s.lazySchema(() =>
  s.object<FinderExclusion>(
    {
      ...finderExclusionProperties,
      id: s.string().check(s.pattern("^(sample_)?fex_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
    },
    { additionalProperties: s.json() },
  ),
);
