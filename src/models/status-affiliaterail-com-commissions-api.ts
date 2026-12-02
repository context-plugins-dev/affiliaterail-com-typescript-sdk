import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComCommissionsApi = {
  Pending: "pending",
  Approved: "approved",
  Due: "due",
  Paid: "paid",
  Rejected: "rejected",
  Voided: "voided",
} as const;
export type StatusAffiliaterailComCommissionsApi =
  | (typeof StatusAffiliaterailComCommissionsApi)[keyof typeof StatusAffiliaterailComCommissionsApi]
  | (string & {});

export const statusAffiliaterailComCommissionsApiSchema: EnumSchema<StatusAffiliaterailComCommissionsApi> =
  s.enumOf<StatusAffiliaterailComCommissionsApi>(StatusAffiliaterailComCommissionsApi);
