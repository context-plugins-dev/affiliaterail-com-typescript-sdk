import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Suspend or reinstate. Approval of a pending partner goes through applications. */
export const StatusAffiliaterailComPartnersApi = {
  Active: "active",
  Suspended: "suspended",
} as const;
export type StatusAffiliaterailComPartnersApi =
  | (typeof StatusAffiliaterailComPartnersApi)[keyof typeof StatusAffiliaterailComPartnersApi]
  | (string & {});

export const statusAffiliaterailComPartnersApiSchema: EnumSchema<StatusAffiliaterailComPartnersApi> =
  s.enumOf<StatusAffiliaterailComPartnersApi>(StatusAffiliaterailComPartnersApi);
