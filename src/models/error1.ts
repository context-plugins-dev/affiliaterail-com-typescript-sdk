import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Error1 = {
  type: Type;
  code: string;
  message: string;
  param?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const error1Schema: Schema<Error1> = s.object<Error1>(
  {
    type: typeSchema,
    code: s.string(),
    message: s.string(),
    param: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
