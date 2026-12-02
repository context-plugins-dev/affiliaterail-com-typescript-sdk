import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `commission_created` when the sale produced a commission; `sale_recorded` when we accepted the
 * sale and paid nobody (see `warnings` for why)
 */
export const ActivityOutcome = {
  CommissionCreated: "commission_created",
  SaleRecorded: "sale_recorded",
} as const;
export type ActivityOutcome = (typeof ActivityOutcome)[keyof typeof ActivityOutcome] | (string & {});

export const activityOutcomeSchema: EnumSchema<ActivityOutcome> = s.enumOf<ActivityOutcome>(ActivityOutcome);
