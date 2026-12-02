import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  StatusAffiliaterailComCustomersApi,
  statusAffiliaterailComCustomersApiSchema,
} from "./status-affiliaterail-com-customers-api.js";

export type CustomerCreate = {
  /** Prefixed id (`prg_…`) */
  programId: string;
  /** Attribute directly to a partner */
  partnerId?: string;
  /**
   * Or attribute through the click the visitor arrived on (one of partner_id or click_id is
   * required)
   */
  clickId?: string;
  email?: string;
  name?: string;
  /** Your own id for this customer */
  identifier?: string;
  /** The processor's customer id, used to match incoming charges */
  externalCustomerId?: string;
  /** @default StatusAffiliaterailComCustomersApi.Lead */
  status?: StatusAffiliaterailComCustomersApi;
  /** Your own key/value data, stored as given */
  metadata?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customerCreateProperties: s.Shape<CustomerCreate> = {
  programId: s.string(),
  partnerId: s.optional(s.string()),
  clickId: s.optional(s.string()),
  email: s.optional(s.string()),
  name: s.optional(s.string()),
  identifier: s.optional(s.string()),
  externalCustomerId: s.optional(s.string()),
  status: s.defaulted(statusAffiliaterailComCustomersApiSchema, StatusAffiliaterailComCustomersApi.Lead),
  metadata: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    programId: "program_id",
    partnerId: "partner_id",
    clickId: "click_id",
    externalCustomerId: "external_customer_id",
  },
};

export const customerCreateInternalSchema: Schema<CustomerCreate> = s.object<CustomerCreate>(
  customerCreateProperties,
  { additionalProperties: s.json() },
);

export const customerCreateSchema: Schema<CustomerCreate> = s.lazySchema(() =>
  s.object<CustomerCreate>(
    {
      ...customerCreateProperties,
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
      partnerId: s.optional(s.string().check(s.pattern("^(sample_)?part_"))),
      clickId: s.optional(s.string().check(s.pattern("^(sample_)?clk_"))),
      email: s.optional(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
