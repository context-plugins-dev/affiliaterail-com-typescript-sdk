import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ReasonDoNotContact = {
  AskedNotTo: "asked_not_to",
  BadExperience: "bad_experience",
  PartnerConflict: "partner_conflict",
  Legal: "legal",
  Other: "other",
} as const;
export type ReasonDoNotContact = (typeof ReasonDoNotContact)[keyof typeof ReasonDoNotContact] | (string & {});

export const reasonDoNotContactSchema: EnumSchema<ReasonDoNotContact> =
  s.enumOf<ReasonDoNotContact>(ReasonDoNotContact);
