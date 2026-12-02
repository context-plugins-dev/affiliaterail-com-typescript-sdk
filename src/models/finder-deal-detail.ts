import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderDealTermsInternalSchema,
  finderDealTermsSchema,
  type FinderDealTerms,
} from "./finder-deal-terms.js";
import {
  finderDealVersionInternalSchema,
  finderDealVersionSchema,
  type FinderDealVersion,
} from "./finder-deal-version.js";
import {
  statusAffiliaterailComRecruitAffiliatesAiApiSchema,
  type StatusAffiliaterailComRecruitAffiliatesAiApi,
} from "./status-affiliaterail-com-recruit-affiliates-ai-api.js";
import { verdictSchema, type Verdict } from "./verdict.js";

export type FinderDealDetail = {
  /** Prefixed id (`fdl_…`) */
  id: string;
  /** @default "finder_deal" */
  object?: "finder_deal";
  /** Prefixed id (`fbr_…`) */
  brandId: string;
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  prospectName: string;
  /** `saved` terms can change. `agreed` and `activated` are frozen. */
  status: StatusAffiliaterailComRecruitAffiliatesAiApi;
  /** Goes up by one each time new terms are offered */
  version: number;
  terms: FinderDealTerms | null;
  termsSummary: string | null;
  verdict: Verdict | null;
  theirAsk: string | null;
  notes: string | null;
  /** ISO-8601, UTC */
  agreedAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Every version of the terms, oldest first */
  versions: FinderDealVersion[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderDealDetailProperties: s.Shape<FinderDealDetail> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_deal"), "finder_deal"),
  brandId: s.string(),
  prospectId: s.string(),
  prospectName: s.string(),
  status: statusAffiliaterailComRecruitAffiliatesAiApiSchema,
  version: s.int(),
  terms: s.nullable(s.lazy(() => finderDealTermsInternalSchema)),
  termsSummary: s.nullable(s.string()),
  verdict: s.nullable(s.lazy(() => verdictSchema)),
  theirAsk: s.nullable(s.string()),
  notes: s.nullable(s.string()),
  agreedAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  versions: s.array(s.lazy(() => finderDealVersionInternalSchema)),
  _keysMap: {
    brandId: "brand_id",
    prospectId: "prospect_id",
    prospectName: "prospect_name",
    termsSummary: "terms_summary",
    theirAsk: "their_ask",
    agreedAt: "agreed_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const finderDealDetailInternalSchema: Schema<FinderDealDetail> = s.object<FinderDealDetail>(
  finderDealDetailProperties,
  { additionalProperties: s.json() },
);

export const finderDealDetailSchema: Schema<FinderDealDetail> = s.lazySchema(() =>
  s.object<FinderDealDetail>(
    {
      ...finderDealDetailProperties,
      id: s.string().check(s.pattern("^(sample_)?fdl_")),
      brandId: s.string().check(s.pattern("^(sample_)?fbr_")),
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
      terms: s.nullable(s.lazy(() => finderDealTermsSchema)),
      versions: s.array(s.lazy(() => finderDealVersionSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
