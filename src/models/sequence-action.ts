import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceAction = {
  programId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceActionSchema: Schema<SequenceAction> = s.object<SequenceAction>(
  {
    programId: s.string(),
    _keysMap: {
      programId: "program_id",
    },
  },
  { additionalProperties: s.json() },
);
