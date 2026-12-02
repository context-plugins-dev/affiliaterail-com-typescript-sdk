import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAffiliaterailComReferralsApiSchema,
  type StatusAffiliaterailComReferralsApi,
} from "./status-affiliaterail-com-referrals-api.js";
import { trackedBySchema, type TrackedBy } from "./tracked-by.js";

export type Referral = {
  /** Prefixed id (`ref_…`) */
  id: string;
  /** @default "referral" */
  object?: "referral";
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** Prefixed id (`lnk_…`) */
  linkId: string | null;
  landingUrl: string | null;
  utm?: Record<string, unknown>;
  trackedBy: TrackedBy;
  status: StatusAffiliaterailComReferralsApi;
  /** ISO-8601, UTC */
  expiresAt: Date;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referralProperties: s.Shape<Referral> = {
  id: s.string(),
  object: s.defaulted(s.literal("referral"), "referral"),
  programId: s.string(),
  partnerId: s.string(),
  linkId: s.nullable(s.string()),
  landingUrl: s.nullable(s.string()),
  utm: s.optional(s.record(s.string(), s.unknown())),
  trackedBy: trackedBySchema,
  status: statusAffiliaterailComReferralsApiSchema,
  expiresAt: s.dateTime(),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    linkId: "link_id",
    landingUrl: "landing_url",
    trackedBy: "tracked_by",
    expiresAt: "expires_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const referralInternalSchema: Schema<Referral> = s.object<Referral>(referralProperties, {
  additionalProperties: s.json(),
});

export const referralSchema: Schema<Referral> = s.lazySchema(() =>
  s.object<Referral>(
    {
      ...referralProperties,
      id: s.string().check(s.pattern("^(sample_)?ref_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      linkId: s.nullable(s.string().check(s.pattern("^(sample_)?lnk_"))),
    },
    { additionalProperties: s.json() },
  ),
);
