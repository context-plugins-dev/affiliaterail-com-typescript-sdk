import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderRestoreResult = {
  /** @default "finder_restore_result" */
  object?: "finder_restore_result";
  restored: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderRestoreResultProperties: s.Shape<FinderRestoreResult> = {
  object: s.defaulted(s.literal("finder_restore_result"), "finder_restore_result"),
  restored: s.array(s.string()),
};

export const finderRestoreResultInternalSchema: Schema<FinderRestoreResult> = s.object<FinderRestoreResult>(
  finderRestoreResultProperties,
  { additionalProperties: s.json() },
);

export const finderRestoreResultSchema: Schema<FinderRestoreResult> = s.lazySchema(() =>
  s.object<FinderRestoreResult>(
    {
      ...finderRestoreResultProperties,
      restored: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))),
    },
    { additionalProperties: s.json() },
  ),
);
