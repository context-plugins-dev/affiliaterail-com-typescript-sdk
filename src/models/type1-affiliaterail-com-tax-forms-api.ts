import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type1AffiliaterailComTaxFormsApi = {
  AuthenticationError: "authentication_error",
  PermissionError: "permission_error",
  InvalidRequestError: "invalid_request_error",
  NotFoundError: "not_found_error",
  ConflictError: "conflict_error",
  RateLimitError: "rate_limit_error",
  PlanError: "plan_error",
  NotImplementedError: "not_implemented_error",
  ApiError: "api_error",
} as const;
export type Type1AffiliaterailComTaxFormsApi =
  | (typeof Type1AffiliaterailComTaxFormsApi)[keyof typeof Type1AffiliaterailComTaxFormsApi]
  | (string & {});

export const type1AffiliaterailComTaxFormsApiSchema: EnumSchema<Type1AffiliaterailComTaxFormsApi> =
  s.enumOf<Type1AffiliaterailComTaxFormsApi>(Type1AffiliaterailComTaxFormsApi);
