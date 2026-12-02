import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partnerStatsInternalSchema, partnerStatsSchema, type PartnerStats } from "./partner-stats.js";
import {
  status1AffiliaterailComPartnersApiSchema,
  type Status1AffiliaterailComPartnersApi,
} from "./status1-affiliaterail-com-partners-api.js";

export type Partner = {
  /** Prefixed id (`part_…`) */
  id: string;
  /** @default "partner" */
  object?: "partner";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`grp_…`) */
  groupId: string | null;
  email: string;
  firstName: string | null;
  lastName: string | null;
  displayName: string | null;
  companyName: string | null;
  websiteUrl: string | null;
  countryCode: string | null;
  languageCode: string | null;
  /** The `?ref=` value */
  handle: string;
  status: Status1AffiliaterailComPartnersApi;
  declineReason: string | null;
  suspensionReason: string | null;
  /** The program's currency; every amount on this partner is in it */
  currency: string;
  /** Per-partner threshold override; null means the program's */
  minPayoutMinor: number | null;
  /** ISO-8601, UTC */
  termsAcceptedAt: Date | null;
  termsVersion: string | null;
  completedOnboarding: boolean;
  emailFirstReferral: boolean;
  emailNewReferral: boolean;
  emailPayoutPaid: boolean;
  /** Your own key/value data, stored as given */
  metadata: Record<string, unknown> | null;
  stats?: PartnerStats;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerProperties: s.Shape<Partner> = {
  id: s.string(),
  object: s.defaulted(s.literal("partner"), "partner"),
  programId: s.string(),
  groupId: s.nullable(s.string()),
  email: s.string(),
  firstName: s.nullable(s.string()),
  lastName: s.nullable(s.string()),
  displayName: s.nullable(s.string()),
  companyName: s.nullable(s.string()),
  websiteUrl: s.nullable(s.string()),
  countryCode: s.nullable(s.string()),
  languageCode: s.nullable(s.string()),
  handle: s.string(),
  status: status1AffiliaterailComPartnersApiSchema,
  declineReason: s.nullable(s.string()),
  suspensionReason: s.nullable(s.string()),
  currency: s.string(),
  minPayoutMinor: s.nullable(s.int()),
  termsAcceptedAt: s.nullable(s.dateTime()),
  termsVersion: s.nullable(s.string()),
  completedOnboarding: s.boolean(),
  emailFirstReferral: s.boolean(),
  emailNewReferral: s.boolean(),
  emailPayoutPaid: s.boolean(),
  metadata: s.nullable(s.record(s.string(), s.unknown())),
  stats: s.optional(s.lazy(() => partnerStatsInternalSchema)),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    groupId: "group_id",
    firstName: "first_name",
    lastName: "last_name",
    displayName: "display_name",
    companyName: "company_name",
    websiteUrl: "website_url",
    countryCode: "country_code",
    languageCode: "language_code",
    declineReason: "decline_reason",
    suspensionReason: "suspension_reason",
    minPayoutMinor: "min_payout_minor",
    termsAcceptedAt: "terms_accepted_at",
    termsVersion: "terms_version",
    completedOnboarding: "completed_onboarding",
    emailFirstReferral: "email_first_referral",
    emailNewReferral: "email_new_referral",
    emailPayoutPaid: "email_payout_paid",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const partnerInternalSchema: Schema<Partner> = s.object<Partner>(partnerProperties, {
  additionalProperties: s.json(),
});

export const partnerSchema: Schema<Partner> = s.lazySchema(() =>
  s.object<Partner>(
    {
      ...partnerProperties,
      id: s.string().check(s.pattern("^(sample_)?part_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      groupId: s.nullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      email: s.string().check(s.email()),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
      stats: s.optional(s.lazy(() => partnerStatsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
