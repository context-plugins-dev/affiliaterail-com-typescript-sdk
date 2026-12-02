import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind3 = {
  List: "list",
  Stage: "stage",
  Segment: "segment",
} as const;
export type Kind3 = (typeof Kind3)[keyof typeof Kind3] | (string & {});

export const kind3Schema: EnumSchema<Kind3> = s.enumOf<Kind3>(Kind3);
