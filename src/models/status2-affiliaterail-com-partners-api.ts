import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `pending` puts the partner in the review queue instead of activating them */
export const Status2AffiliaterailComPartnersApi = {
  Active: "active",
  Pending: "pending",
} as const;
export type Status2AffiliaterailComPartnersApi =
  | (typeof Status2AffiliaterailComPartnersApi)[keyof typeof Status2AffiliaterailComPartnersApi]
  | (string & {});

export const status2AffiliaterailComPartnersApiSchema: EnumSchema<Status2AffiliaterailComPartnersApi> =
  s.enumOf<Status2AffiliaterailComPartnersApi>(Status2AffiliaterailComPartnersApi);
