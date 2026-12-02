import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeAffiliaterailComTaxFormsApi = {
  W9: "w9",
  W8Ben: "w8ben",
  W8Bene: "w8bene",
} as const;
export type TypeAffiliaterailComTaxFormsApi =
  | (typeof TypeAffiliaterailComTaxFormsApi)[keyof typeof TypeAffiliaterailComTaxFormsApi]
  | (string & {});

export const typeAffiliaterailComTaxFormsApiSchema: EnumSchema<TypeAffiliaterailComTaxFormsApi> =
  s.enumOf<TypeAffiliaterailComTaxFormsApi>(TypeAffiliaterailComTaxFormsApi);
