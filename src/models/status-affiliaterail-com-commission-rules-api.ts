import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComCommissionRulesApi = {
  Active: "active",
  Inactive: "inactive",
} as const;
export type StatusAffiliaterailComCommissionRulesApi =
  | (typeof StatusAffiliaterailComCommissionRulesApi)[keyof typeof StatusAffiliaterailComCommissionRulesApi]
  | (string & {});

export const statusAffiliaterailComCommissionRulesApiSchema: EnumSchema<StatusAffiliaterailComCommissionRulesApi> =
  s.enumOf<StatusAffiliaterailComCommissionRulesApi>(StatusAffiliaterailComCommissionRulesApi);
