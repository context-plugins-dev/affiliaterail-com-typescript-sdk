import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusPending = {
  Pending: "pending",
  Active: "active",
  Declined: "declined",
  Suspended: "suspended",
} as const;
export type StatusPending = (typeof StatusPending)[keyof typeof StatusPending] | (string & {});

export const statusPendingSchema: EnumSchema<StatusPending> = s.enumOf<StatusPending>(StatusPending);
