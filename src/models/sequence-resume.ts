import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SequenceResume = {
  programId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sequenceResumeSchema: Schema<SequenceResume> = s.object<SequenceResume>(
  {
    programId: s.string(),
    _keysMap: {
      programId: "program_id",
    },
  },
  { additionalProperties: s.json() },
);
