import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CommissionDecision = {
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const commissionDecisionSchema: Schema<CommissionDecision> = s.object<CommissionDecision>(
  {
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
