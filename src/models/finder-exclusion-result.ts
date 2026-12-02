import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderExclusionResult = {
  /** @default "finder_exclusion_result" */
  object?: "finder_exclusion_result";
  added: number;
  unresolved: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const finderExclusionResultSchema: Schema<FinderExclusionResult> = s.object<FinderExclusionResult>(
  {
    object: s.defaulted(s.literal("finder_exclusion_result"), "finder_exclusion_result"),
    added: s.int(),
    unresolved: s.int(),
  },
  { additionalProperties: s.json() },
);
