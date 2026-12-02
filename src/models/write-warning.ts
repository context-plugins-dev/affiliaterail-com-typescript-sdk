import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type WriteWarning = {
  code: Code;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const writeWarningSchema: Schema<WriteWarning> = s.object<WriteWarning>(
  {
    code: codeSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
