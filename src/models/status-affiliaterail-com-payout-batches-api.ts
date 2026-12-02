import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComPayoutBatchesApi = {
  Pending: "pending",
  NotEligible: "not_eligible",
} as const;
export type StatusAffiliaterailComPayoutBatchesApi =
  | (typeof StatusAffiliaterailComPayoutBatchesApi)[keyof typeof StatusAffiliaterailComPayoutBatchesApi]
  | (string & {});

export const statusAffiliaterailComPayoutBatchesApiSchema: EnumSchema<StatusAffiliaterailComPayoutBatchesApi> =
  s.enumOf<StatusAffiliaterailComPayoutBatchesApi>(StatusAffiliaterailComPayoutBatchesApi);
