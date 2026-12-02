import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payoutTermSchema, type PayoutTerm } from "./payout-term.js";
import {
  statusAffiliaterailComProgramsApiSchema,
  type StatusAffiliaterailComProgramsApi,
} from "./status-affiliaterail-com-programs-api.js";

export type ProgramUpdate = {
  name?: string;
  productName?: string;
  websiteUrl?: string;
  status?: StatusAffiliaterailComProgramsApi;
  termsUrl?: string | null;
  cookieDays?: number;
  commissionOnNetRevenue?: boolean;
  holdingPeriodDays?: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  minPayoutMinor?: number;
  payoutTerm?: PayoutTerm;
  blockSelfReferrals?: boolean;
  blockedCountries?: string[];
  requireTaxForms?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const programUpdateProperties: s.Shape<ProgramUpdate> = {
  name: s.optional(s.string()),
  productName: s.optional(s.string()),
  websiteUrl: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusAffiliaterailComProgramsApiSchema)),
  termsUrl: s.optionalNullable(s.string()),
  cookieDays: s.optional(s.int()),
  commissionOnNetRevenue: s.optional(s.boolean()),
  holdingPeriodDays: s.optional(s.int()),
  minPayoutMinor: s.optional(s.int()),
  payoutTerm: s.optional(s.lazy(() => payoutTermSchema)),
  blockSelfReferrals: s.optional(s.boolean()),
  blockedCountries: s.optional(s.array(s.string())),
  requireTaxForms: s.optional(s.boolean()),
  _keysMap: {
    productName: "product_name",
    websiteUrl: "website_url",
    termsUrl: "terms_url",
    cookieDays: "cookie_days",
    commissionOnNetRevenue: "commission_on_net_revenue",
    holdingPeriodDays: "holding_period_days",
    minPayoutMinor: "min_payout_minor",
    payoutTerm: "payout_term",
    blockSelfReferrals: "block_self_referrals",
    blockedCountries: "blocked_countries",
    requireTaxForms: "require_tax_forms",
  },
};

export const programUpdateInternalSchema: Schema<ProgramUpdate> = s.object<ProgramUpdate>(
  programUpdateProperties,
  { additionalProperties: s.json() },
);

export const programUpdateSchema: Schema<ProgramUpdate> = s.lazySchema(() =>
  s.object<ProgramUpdate>(
    {
      ...programUpdateProperties,
      name: s.optional(s.string().check(s.minLength(1))),
      productName: s.optional(s.string().check(s.minLength(1))),
      websiteUrl: s.optional(s.string().check(s.url())),
      termsUrl: s.optionalNullable(s.string().check(s.url())),
      cookieDays: s.optional(s.int().check(s.gte(1), s.lte(365))),
      holdingPeriodDays: s.optional(s.int().check(s.gte(0), s.lte(180))),
      minPayoutMinor: s.optional(s.int().check(s.gte(0))),
      blockedCountries: s.optional(s.array(s.string().check(s.minLength(2), s.maxLength(2)))),
    },
    { additionalProperties: s.json() },
  ),
);
