import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeErrorSchema, type TypeError } from "./type-error.js";

export type ErrorWithTypeAffiliaterailComTaxFormsApi = {
  type: TypeError;
  code: string;
  message: string;
  param?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithTypeAffiliaterailComTaxFormsApiSchema: Schema<ErrorWithTypeAffiliaterailComTaxFormsApi> =
  s.object<ErrorWithTypeAffiliaterailComTaxFormsApi>(
    {
      type: typeErrorSchema,
      code: s.string(),
      message: s.string(),
      param: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
