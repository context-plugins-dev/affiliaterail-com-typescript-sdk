import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TrackedBy = {
  Link: "link",
  Coupon: "coupon",
  Manual: "manual",
  Api: "api",
} as const;
export type TrackedBy = (typeof TrackedBy)[keyof typeof TrackedBy] | (string & {});

export const trackedBySchema: EnumSchema<TrackedBy> = s.enumOf<TrackedBy>(TrackedBy);
