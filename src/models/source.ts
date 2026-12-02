import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kind3Schema, type Kind3 } from "./kind3.js";

export type Source = {
  kind: Kind3;
  listId: string | null;
  stage: string | null;
  /** The segment the campaign was picked from, when `kind` is `segment` */
  segmentId: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    kind: kind3Schema,
    listId: s.nullable(s.string()),
    stage: s.nullable(s.string()),
    segmentId: s.nullable(s.string()),
    _keysMap: {
      listId: "list_id",
      segmentId: "segment_id",
    },
  },
  { additionalProperties: s.json() },
);
