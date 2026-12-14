import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `refunded` is written by the refund itself */
export const StatusCustomerUpdate = {
  Lead: "lead",
  Trial: "trial",
  Active: "active",
  Cancelled: "cancelled",
  Suspended: "suspended",
} as const;
export type StatusCustomerUpdate =
  | (typeof StatusCustomerUpdate)[keyof typeof StatusCustomerUpdate]
  | (string & {});

export const statusCustomerUpdateSchema: EnumSchema<StatusCustomerUpdate> =
  s.enumOf<StatusCustomerUpdate>(StatusCustomerUpdate);
