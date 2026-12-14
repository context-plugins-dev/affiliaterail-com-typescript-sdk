import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type ErrorWithType = {
  type: Type;
  code: string;
  message: string;
  param?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorWithTypeSchema: Schema<ErrorWithType> = s.object<ErrorWithType>(
  {
    type: typeSchema,
    code: s.string(),
    message: s.string(),
    param: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
