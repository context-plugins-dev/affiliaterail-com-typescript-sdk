import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  type1AffiliaterailComTaxFormsApiSchema,
  type Type1AffiliaterailComTaxFormsApi,
} from "./type1-affiliaterail-com-tax-forms-api.js";

export type Error1AffiliaterailComTaxFormsApi = {
  type: Type1AffiliaterailComTaxFormsApi;
  code: string;
  message: string;
  param?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error1AffiliaterailComTaxFormsApiSchema: Schema<Error1AffiliaterailComTaxFormsApi> =
  s.object<Error1AffiliaterailComTaxFormsApi>(
    {
      type: type1AffiliaterailComTaxFormsApiSchema,
      code: s.string(),
      message: s.string(),
      param: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
