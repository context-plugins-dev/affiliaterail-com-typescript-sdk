import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HasEmail = {
  True: "true",
  False: "false",
} as const;
export type HasEmail = (typeof HasEmail)[keyof typeof HasEmail] | (string & {});

export const hasEmailSchema: EnumSchema<HasEmail> = s.enumOf<HasEmail>(HasEmail);
