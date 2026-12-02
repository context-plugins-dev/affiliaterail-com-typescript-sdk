import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `unverified` covers catch-all domains too */
export const Verification = {
  Verified: "verified",
  Unverified: "unverified",
} as const;
export type Verification = (typeof Verification)[keyof typeof Verification] | (string & {});

export const verificationSchema: EnumSchema<Verification> = s.enumOf<Verification>(Verification);
