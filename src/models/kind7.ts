import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Kind7 = {
  Member: "member",
  System: "system",
} as const;
export type Kind7 = (typeof Kind7)[keyof typeof Kind7] | (string & {});

export const kind7Schema: EnumSchema<Kind7> = s.enumOf<Kind7>(Kind7);
