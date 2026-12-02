import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status1AffiliaterailComPartnersApi = {
  Pending: "pending",
  Active: "active",
  Declined: "declined",
  Suspended: "suspended",
} as const;
export type Status1AffiliaterailComPartnersApi =
  | (typeof Status1AffiliaterailComPartnersApi)[keyof typeof Status1AffiliaterailComPartnersApi]
  | (string & {});

export const status1AffiliaterailComPartnersApiSchema: EnumSchema<Status1AffiliaterailComPartnersApi> =
  s.enumOf<Status1AffiliaterailComPartnersApi>(Status1AffiliaterailComPartnersApi);
