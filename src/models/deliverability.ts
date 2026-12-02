import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What we know about whether the address takes mail: `verified` (the mail server accepted it),
 * `catch_all` (the server accepts every address, so it may still bounce), `mx_ok` (not checked
 * itself, but its domain has a mail server), `unchecked` (nothing checked, or the check timed out)
 * or `invalid`. Null when nothing was found.
 */
export const Deliverability = {
  Verified: "verified",
  CatchAll: "catch_all",
  MxOk: "mx_ok",
  Unchecked: "unchecked",
  Invalid: "invalid",
} as const;
export type Deliverability = (typeof Deliverability)[keyof typeof Deliverability] | (string & {});

export const deliverabilitySchema: EnumSchema<Deliverability> = s.enumOf<Deliverability>(Deliverability);
