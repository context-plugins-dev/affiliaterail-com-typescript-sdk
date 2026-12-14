import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Default: both */
export const StatusGetV1CommissionsMaturing = {
  Approved: "approved",
  Pending: "pending",
} as const;
export type StatusGetV1CommissionsMaturing =
  | (typeof StatusGetV1CommissionsMaturing)[keyof typeof StatusGetV1CommissionsMaturing]
  | (string & {});

export const statusGetV1CommissionsMaturingSchema: EnumSchema<StatusGetV1CommissionsMaturing> =
  s.enumOf<StatusGetV1CommissionsMaturing>(StatusGetV1CommissionsMaturing);
