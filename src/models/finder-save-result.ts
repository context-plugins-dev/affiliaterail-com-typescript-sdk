import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderSaveResult = {
  /** @default "finder_save_result" */
  object?: "finder_save_result";
  /** The ids that weren't saved before this call */
  saved: string[];
  /** True when the brand has no default offer yet, so these have no deal until one is written */
  needsOffer: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSaveResultProperties: s.Shape<FinderSaveResult> = {
  object: s.defaulted(s.literal("finder_save_result"), "finder_save_result"),
  saved: s.array(s.string()),
  needsOffer: s.boolean(),
  _keysMap: {
    needsOffer: "needs_offer",
  },
};

export const finderSaveResultInternalSchema: Schema<FinderSaveResult> = s.object<FinderSaveResult>(
  finderSaveResultProperties,
  { additionalProperties: s.json() },
);

export const finderSaveResultSchema: Schema<FinderSaveResult> = s.lazySchema(() =>
  s.object<FinderSaveResult>(
    {
      ...finderSaveResultProperties,
      saved: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))),
    },
    { additionalProperties: s.json() },
  ),
);
