import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAffiliaterailComPartnersApiSchema,
  type StatusAffiliaterailComPartnersApi,
} from "./status-affiliaterail-com-partners-api.js";

export type PartnerUpdate = {
  firstName?: string | null;
  lastName?: string | null;
  displayName?: string | null;
  companyName?: string | null;
  websiteUrl?: string | null;
  countryCode?: string | null;
  handle?: string;
  /** Prefixed id (`grp_…`) */
  groupId?: string | null;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  minPayoutMinor?: number | null;
  /** Suspend or reinstate. Approval of a pending partner goes through applications. */
  status?: StatusAffiliaterailComPartnersApi;
  suspensionReason?: string | null;
  /** Replaces the partner's tags */
  tagIds?: string[];
  /** Your own key/value data, stored as given */
  metadata?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerUpdateProperties: s.Shape<PartnerUpdate> = {
  firstName: s.optionalNullable(s.string()),
  lastName: s.optionalNullable(s.string()),
  displayName: s.optionalNullable(s.string()),
  companyName: s.optionalNullable(s.string()),
  websiteUrl: s.optionalNullable(s.string()),
  countryCode: s.optionalNullable(s.string()),
  handle: s.optional(s.string()),
  groupId: s.optionalNullable(s.string()),
  minPayoutMinor: s.optionalNullable(s.int()),
  status: s.optional(s.lazy(() => statusAffiliaterailComPartnersApiSchema)),
  suspensionReason: s.optionalNullable(s.string()),
  tagIds: s.optional(s.array(s.string())),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    firstName: "first_name",
    lastName: "last_name",
    displayName: "display_name",
    companyName: "company_name",
    websiteUrl: "website_url",
    countryCode: "country_code",
    groupId: "group_id",
    minPayoutMinor: "min_payout_minor",
    suspensionReason: "suspension_reason",
    tagIds: "tag_ids",
  },
};

export const partnerUpdateInternalSchema: Schema<PartnerUpdate> = s.object<PartnerUpdate>(
  partnerUpdateProperties,
  { additionalProperties: s.json() },
);

export const partnerUpdateSchema: Schema<PartnerUpdate> = s.lazySchema(() =>
  s.object<PartnerUpdate>(
    {
      ...partnerUpdateProperties,
      websiteUrl: s.optionalNullable(s.string().check(s.url())),
      countryCode: s.optionalNullable(s.string().check(s.minLength(2), s.maxLength(2))),
      handle: s.optional(s.string().check(s.pattern("^[a-z0-9][a-z0-9-]{0,30}[a-z0-9]$"))),
      groupId: s.optionalNullable(s.string().check(s.pattern("^(sample_)?grp_"))),
      minPayoutMinor: s.optionalNullable(s.int().check(s.gte(0))),
      tagIds: s.optional(s.array(s.string().check(s.pattern("^(sample_)?tag_")))),
    },
    { additionalProperties: s.json() },
  ),
);
