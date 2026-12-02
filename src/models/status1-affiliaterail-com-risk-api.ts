import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status1AffiliaterailComRiskApi = {
  Open: "open",
  Reviewing: "reviewing",
  Resolved: "resolved",
  Dismissed: "dismissed",
} as const;
export type Status1AffiliaterailComRiskApi =
  | (typeof Status1AffiliaterailComRiskApi)[keyof typeof Status1AffiliaterailComRiskApi]
  | (string & {});

export const status1AffiliaterailComRiskApiSchema: EnumSchema<Status1AffiliaterailComRiskApi> =
  s.enumOf<Status1AffiliaterailComRiskApi>(Status1AffiliaterailComRiskApi);
