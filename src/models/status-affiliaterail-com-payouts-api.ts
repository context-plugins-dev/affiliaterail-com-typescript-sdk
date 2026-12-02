import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComPayoutsApi = {
  NotEligible: "not_eligible",
  Pending: "pending",
  Processing: "processing",
  Paid: "paid",
  Failed: "failed",
} as const;
export type StatusAffiliaterailComPayoutsApi =
  | (typeof StatusAffiliaterailComPayoutsApi)[keyof typeof StatusAffiliaterailComPayoutsApi]
  | (string & {});

export const statusAffiliaterailComPayoutsApiSchema: EnumSchema<StatusAffiliaterailComPayoutsApi> =
  s.enumOf<StatusAffiliaterailComPayoutsApi>(StatusAffiliaterailComPayoutsApi);
