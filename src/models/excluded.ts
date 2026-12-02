import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Excluded = {
  existingAffiliate?: number;
  doNotContact?: number;
  ruleExcluded?: number;
  samePerson?: number;
  noEmail?: number;
  invalidEmail?: number;
  unverifiedEmail?: number;
  suppressed?: number;
  alreadyContacted?: number;
  notOpen?: number;
  overLimit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const excludedSchema: Schema<Excluded> = s.object<Excluded>(
  {
    existingAffiliate: s.optional(s.int()),
    doNotContact: s.optional(s.int()),
    ruleExcluded: s.optional(s.int()),
    samePerson: s.optional(s.int()),
    noEmail: s.optional(s.int()),
    invalidEmail: s.optional(s.int()),
    unverifiedEmail: s.optional(s.int()),
    suppressed: s.optional(s.int()),
    alreadyContacted: s.optional(s.int()),
    notOpen: s.optional(s.int()),
    overLimit: s.optional(s.int()),
    _keysMap: {
      existingAffiliate: "existing_affiliate",
      doNotContact: "do_not_contact",
      ruleExcluded: "rule_excluded",
      samePerson: "same_person",
      noEmail: "no_email",
      invalidEmail: "invalid_email",
      unverifiedEmail: "unverified_email",
      alreadyContacted: "already_contacted",
      notOpen: "not_open",
      overLimit: "over_limit",
    },
  },
  { additionalProperties: s.json() },
);
