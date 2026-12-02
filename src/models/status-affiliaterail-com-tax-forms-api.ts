import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComTaxFormsApi = {
  NotRequired: "not_required",
  Required: "required",
  Submitted: "submitted",
  Expired: "expired",
  Superseded: "superseded",
} as const;
export type StatusAffiliaterailComTaxFormsApi =
  | (typeof StatusAffiliaterailComTaxFormsApi)[keyof typeof StatusAffiliaterailComTaxFormsApi]
  | (string & {});

export const statusAffiliaterailComTaxFormsApiSchema: EnumSchema<StatusAffiliaterailComTaxFormsApi> =
  s.enumOf<StatusAffiliaterailComTaxFormsApi>(StatusAffiliaterailComTaxFormsApi);
