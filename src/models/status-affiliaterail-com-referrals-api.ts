import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComReferralsApi = {
  Visit: "visit",
  Lead: "lead",
  Converted: "converted",
} as const;
export type StatusAffiliaterailComReferralsApi =
  | (typeof StatusAffiliaterailComReferralsApi)[keyof typeof StatusAffiliaterailComReferralsApi]
  | (string & {});

export const statusAffiliaterailComReferralsApiSchema: EnumSchema<StatusAffiliaterailComReferralsApi> =
  s.enumOf<StatusAffiliaterailComReferralsApi>(StatusAffiliaterailComReferralsApi);
