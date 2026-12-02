import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComCustomersApi = {
  Lead: "lead",
  Trial: "trial",
  Active: "active",
  Cancelled: "cancelled",
  Suspended: "suspended",
} as const;
export type StatusAffiliaterailComCustomersApi =
  | (typeof StatusAffiliaterailComCustomersApi)[keyof typeof StatusAffiliaterailComCustomersApi]
  | (string & {});

export const statusAffiliaterailComCustomersApiSchema: EnumSchema<StatusAffiliaterailComCustomersApi> =
  s.enumOf<StatusAffiliaterailComCustomersApi>(StatusAffiliaterailComCustomersApi);
