import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previousSchema, type Previous } from "./previous.js";
import { stageSchema, type Stage } from "./stage.js";

export type FinderStageResult = {
  /** @default "finder_stage_change" */
  object?: "finder_stage_change";
  /** Prefixed id (`fdi_…`) */
  prospectId: string;
  previous: Previous;
  stage: Stage;
  changed: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderStageResultProperties: s.Shape<FinderStageResult> = {
  object: s.defaulted(s.literal("finder_stage_change"), "finder_stage_change"),
  prospectId: s.string(),
  previous: previousSchema,
  stage: stageSchema,
  changed: s.boolean(),
  _keysMap: {
    prospectId: "prospect_id",
  },
};

export const finderStageResultInternalSchema: Schema<FinderStageResult> = s.object<FinderStageResult>(
  finderStageResultProperties,
  { additionalProperties: s.json() },
);

export const finderStageResultSchema: Schema<FinderStageResult> = s.lazySchema(() =>
  s.object<FinderStageResult>(
    {
      ...finderStageResultProperties,
      prospectId: s.string().check(s.pattern("^(sample_)?fdi_")),
    },
    { additionalProperties: s.json() },
  ),
);
