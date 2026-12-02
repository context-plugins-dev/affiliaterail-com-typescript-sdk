import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ApprovalMode = {
  Immediate: "immediate",
  AfterDays: "after_days",
  Manual: "manual",
} as const;
export type ApprovalMode = (typeof ApprovalMode)[keyof typeof ApprovalMode] | (string & {});

export const approvalModeSchema: EnumSchema<ApprovalMode> = s.enumOf<ApprovalMode>(ApprovalMode);
