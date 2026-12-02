import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { payoutMethodSchema, type PayoutMethod } from "./payout-method.js";
import { payoutTermSchema, type PayoutTerm } from "./payout-term.js";
import { processorSchema, type Processor } from "./processor.js";
import { programStatsSchema, type ProgramStats } from "./program-stats.js";
import {
  statusAffiliaterailComProgramsApiSchema,
  type StatusAffiliaterailComProgramsApi,
} from "./status-affiliaterail-com-programs-api.js";

export type Program = {
  /** Prefixed id (`prg_…`) */
  id: string;
  /** @default "program" */
  object?: "program";
  name: string;
  productName: string;
  websiteUrl: string;
  /** ISO-4217 */
  currency: string;
  status: StatusAffiliaterailComProgramsApi;
  subdomain: string;
  customDomain: string | null;
  termsUrl: string | null;
  termsVersion: string | null;
  cookieDays: number;
  urlParams: string[];
  commissionOnNetRevenue: boolean;
  holdingPeriodDays: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  minPayoutMinor: number;
  payoutTerm: PayoutTerm;
  payoutMethods: PayoutMethod[];
  blockSelfReferrals: boolean;
  blockedCountries: string[];
  requireTaxForms: boolean;
  autoPayoutsEnabled: boolean;
  processor: Processor | null;
  stats?: ProgramStats;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const programProperties: s.Shape<Program> = {
  id: s.string(),
  object: s.defaulted(s.literal("program"), "program"),
  name: s.string(),
  productName: s.string(),
  websiteUrl: s.string(),
  currency: s.string(),
  status: statusAffiliaterailComProgramsApiSchema,
  subdomain: s.string(),
  customDomain: s.nullable(s.string()),
  termsUrl: s.nullable(s.string()),
  termsVersion: s.nullable(s.string()),
  cookieDays: s.int(),
  urlParams: s.array(s.string()),
  commissionOnNetRevenue: s.boolean(),
  holdingPeriodDays: s.int(),
  minPayoutMinor: s.int(),
  payoutTerm: payoutTermSchema,
  payoutMethods: s.array(s.lazy(() => payoutMethodSchema)),
  blockSelfReferrals: s.boolean(),
  blockedCountries: s.array(s.string()),
  requireTaxForms: s.boolean(),
  autoPayoutsEnabled: s.boolean(),
  processor: s.nullable(s.lazy(() => processorSchema)),
  stats: s.optional(s.lazy(() => programStatsSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    productName: "product_name",
    websiteUrl: "website_url",
    customDomain: "custom_domain",
    termsUrl: "terms_url",
    termsVersion: "terms_version",
    cookieDays: "cookie_days",
    urlParams: "url_params",
    commissionOnNetRevenue: "commission_on_net_revenue",
    holdingPeriodDays: "holding_period_days",
    minPayoutMinor: "min_payout_minor",
    payoutTerm: "payout_term",
    payoutMethods: "payout_methods",
    blockSelfReferrals: "block_self_referrals",
    blockedCountries: "blocked_countries",
    requireTaxForms: "require_tax_forms",
    autoPayoutsEnabled: "auto_payouts_enabled",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const programInternalSchema: Schema<Program> = s.object<Program>(programProperties, {
  additionalProperties: s.json(),
});

export const programSchema: Schema<Program> = s.lazySchema(() =>
  s.object<Program>(
    {
      ...programProperties,
      id: s.string().check(s.pattern("^(sample_)?prg_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
