import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderHideResult = {
  /** @default "finder_hide_result" */
  object?: "finder_hide_result";
  hidden: string[];
  /** What the reason changed in the brand's settings, if anything */
  effects: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderHideResultProperties: s.Shape<FinderHideResult> = {
  object: s.defaulted(s.literal("finder_hide_result"), "finder_hide_result"),
  hidden: s.array(s.string()),
  effects: s.array(s.record(s.string(), s.unknown())),
};

export const finderHideResultInternalSchema: Schema<FinderHideResult> = s.object<FinderHideResult>(
  finderHideResultProperties,
  { additionalProperties: s.json() },
);

export const finderHideResultSchema: Schema<FinderHideResult> = s.lazySchema(() =>
  s.object<FinderHideResult>(
    {
      ...finderHideResultProperties,
      hidden: s.array(s.string().check(s.pattern("^(sample_)?fdi_"))),
    },
    { additionalProperties: s.json() },
  ),
);
