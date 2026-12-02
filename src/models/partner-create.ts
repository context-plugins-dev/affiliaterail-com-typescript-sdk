import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  Status2AffiliaterailComPartnersApi,
  status2AffiliaterailComPartnersApiSchema,
} from "./status2-affiliaterail-com-partners-api.js";

export type PartnerCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  companyName?: string;
  websiteUrl?: string;
  countryCode?: string;
  /** 2 to 32 chars, letters, digits, hyphens. Derived from the email when omitted. */
  handle?: string;
  /** Prefixed id (`grp_…`) */
  groupId?: string;
  /**
   * `pending` puts the partner in the review queue instead of activating them
   *
   * @default Status2AffiliaterailComPartnersApi.Active
   */
  status?: Status2AffiliaterailComPartnersApi;
  /** Your own key/value data, stored as given */
  metadata?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const partnerCreateProperties: s.Shape<PartnerCreate> = {
  programId: s.string(),
  email: s.string(),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  companyName: s.optional(s.string()),
  websiteUrl: s.optional(s.string()),
  countryCode: s.optional(s.string()),
  handle: s.optional(s.string()),
  groupId: s.optional(s.string()),
  status: s.defaulted(status2AffiliaterailComPartnersApiSchema, Status2AffiliaterailComPartnersApi.Active),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    programId: "program_id",
    firstName: "first_name",
    lastName: "last_name",
    companyName: "company_name",
    websiteUrl: "website_url",
    countryCode: "country_code",
    groupId: "group_id",
  },
};

export const partnerCreateInternalSchema: Schema<PartnerCreate> = s.object<PartnerCreate>(
  partnerCreateProperties,
  { additionalProperties: s.json() },
);

export const partnerCreateSchema: Schema<PartnerCreate> = s.lazySchema(() =>
  s.object<PartnerCreate>(
    {
      ...partnerCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      email: s.string().check(s.email()),
      websiteUrl: s.optional(s.string().check(s.url())),
      countryCode: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      handle: s.optional(s.string().check(s.pattern("^[a-z0-9][a-z0-9-]{0,30}[a-z0-9]$"))),
      groupId: s.optional(s.string().check(s.pattern("^(sample_)?grp_"))),
    },
    { additionalProperties: s.json() },
  ),
);
