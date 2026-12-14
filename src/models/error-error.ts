import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithTypeSchema, type ErrorWithType } from "./error-with-type.js";

export type ErrorError = {
  error: ErrorWithType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>(
  {
    error: errorWithTypeSchema,
  },
  { additionalProperties: s.json() },
);
