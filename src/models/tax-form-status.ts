import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAffiliaterailComTaxFormsApiSchema,
  type StatusAffiliaterailComTaxFormsApi,
} from "./status-affiliaterail-com-tax-forms-api.js";
import {
  typeAffiliaterailComTaxFormsApiSchema,
  type TypeAffiliaterailComTaxFormsApi,
} from "./type-affiliaterail-com-tax-forms-api.js";

export type TaxFormStatus = {
  /** Prefixed id (`tax_…`) */
  id: string;
  /** @default "tax_form_status" */
  object?: "tax_form_status";
  /** Prefixed id (`part_…`) */
  partnerId: string;
  type: TypeAffiliaterailComTaxFormsApi;
  status: StatusAffiliaterailComTaxFormsApi;
  entityType: string | null;
  countryCode: string | null;
  /** ISO-8601, UTC */
  signedAt: Date | null;
  /** ISO-8601, UTC */
  expiresAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taxFormStatusProperties: s.Shape<TaxFormStatus> = {
  id: s.string(),
  object: s.defaulted(s.literal("tax_form_status"), "tax_form_status"),
  partnerId: s.string(),
  type: typeAffiliaterailComTaxFormsApiSchema,
  status: statusAffiliaterailComTaxFormsApiSchema,
  entityType: s.nullable(s.string()),
  countryCode: s.nullable(s.string()),
  signedAt: s.nullable(s.dateTime()),
  expiresAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    partnerId: "partner_id",
    entityType: "entity_type",
    countryCode: "country_code",
    signedAt: "signed_at",
    expiresAt: "expires_at",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const taxFormStatusInternalSchema: Schema<TaxFormStatus> = s.object<TaxFormStatus>(
  taxFormStatusProperties,
  { additionalProperties: s.json() },
);

export const taxFormStatusSchema: Schema<TaxFormStatus> = s.lazySchema(() =>
  s.object<TaxFormStatus>(
    {
      ...taxFormStatusProperties,
      id: s.string().check(s.pattern("^(sample_)?tax_")),
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
    },
    { additionalProperties: s.json() },
  ),
);
