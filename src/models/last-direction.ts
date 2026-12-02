import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const LastDirection = {
  Inbound: "inbound",
  Outbound: "outbound",
} as const;
export type LastDirection = (typeof LastDirection)[keyof typeof LastDirection] | (string & {});

export const lastDirectionSchema: EnumSchema<LastDirection> = s.enumOf<LastDirection>(LastDirection);
