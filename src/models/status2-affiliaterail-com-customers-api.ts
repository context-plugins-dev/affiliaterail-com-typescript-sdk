import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `refunded` is written by the refund itself */
export const Status2AffiliaterailComCustomersApi = {
  Lead: "lead",
  Trial: "trial",
  Active: "active",
  Cancelled: "cancelled",
  Suspended: "suspended",
} as const;
export type Status2AffiliaterailComCustomersApi =
  | (typeof Status2AffiliaterailComCustomersApi)[keyof typeof Status2AffiliaterailComCustomersApi]
  | (string & {});

export const status2AffiliaterailComCustomersApiSchema: EnumSchema<Status2AffiliaterailComCustomersApi> =
  s.enumOf<Status2AffiliaterailComCustomersApi>(Status2AffiliaterailComCustomersApi);
