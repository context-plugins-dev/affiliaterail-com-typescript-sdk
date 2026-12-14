import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `pending` puts the partner in the review queue instead of activating them */
export const StatusPartnerCreate = {
  Active: "active",
  Pending: "pending",
} as const;
export type StatusPartnerCreate =
  | (typeof StatusPartnerCreate)[keyof typeof StatusPartnerCreate]
  | (string & {});

export const statusPartnerCreateSchema: EnumSchema<StatusPartnerCreate> =
  s.enumOf<StatusPartnerCreate>(StatusPartnerCreate);
