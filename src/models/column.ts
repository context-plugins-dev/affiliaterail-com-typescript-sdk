import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderPipelineCardInternalSchema,
  finderPipelineCardSchema,
  type FinderPipelineCard,
} from "./finder-pipeline-card.js";
import { stageSchema, type Stage } from "./stage.js";

export type Column = {
  stage: Stage;
  /** Every card in the stage; `cards` holds up to 100 */
  count: number;
  cards: FinderPipelineCard[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const columnProperties: s.Shape<Column> = {
  stage: stageSchema,
  count: s.int(),
  cards: s.array(s.lazy(() => finderPipelineCardInternalSchema)),
};

export const columnInternalSchema: Schema<Column> = s.object<Column>(columnProperties, {
  additionalProperties: s.json(),
});

export const columnSchema: Schema<Column> = s.lazySchema(() =>
  s.object<Column>(
    {
      ...columnProperties,
      cards: s.array(s.lazy(() => finderPipelineCardSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
