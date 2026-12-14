import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusRefunded = {
  Lead: "lead",
  Trial: "trial",
  Active: "active",
  Cancelled: "cancelled",
  Refunded: "refunded",
  Suspended: "suspended",
} as const;
export type StatusRefunded = (typeof StatusRefunded)[keyof typeof StatusRefunded] | (string & {});

export const statusRefundedSchema: EnumSchema<StatusRefunded> = s.enumOf<StatusRefunded>(StatusRefunded);
