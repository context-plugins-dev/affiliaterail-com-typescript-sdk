import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `dismissed` closes it as a false alarm */
export const StatusAffiliaterailComRiskApi = {
  Resolved: "resolved",
  Dismissed: "dismissed",
} as const;
export type StatusAffiliaterailComRiskApi =
  | (typeof StatusAffiliaterailComRiskApi)[keyof typeof StatusAffiliaterailComRiskApi]
  | (string & {});

export const statusAffiliaterailComRiskApiSchema: EnumSchema<StatusAffiliaterailComRiskApi> =
  s.enumOf<StatusAffiliaterailComRiskApi>(StatusAffiliaterailComRiskApi);
