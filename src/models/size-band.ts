import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** nano is under 10k followers, micro 10k to 100k, mid 100k to 1m, macro over 1m */
export const SizeBand = {
  Nano: "nano",
  Micro: "micro",
  Mid: "mid",
  Macro: "macro",
  Mixed: "mixed",
  Unknown: "unknown",
} as const;
export type SizeBand = (typeof SizeBand)[keyof typeof SizeBand] | (string & {});

export const sizeBandSchema: EnumSchema<SizeBand> = s.enumOf<SizeBand>(SizeBand);
