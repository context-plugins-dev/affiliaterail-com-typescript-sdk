import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { countsSchema, type Counts } from "./counts.js";
import {
  status1AffiliaterailComMessagingApiSchema,
  type Status1AffiliaterailComMessagingApi,
} from "./status1-affiliaterail-com-messaging-api.js";
import {
  triggerAffiliaterailComMessagingApiSchema,
  type TriggerAffiliaterailComMessagingApi,
} from "./trigger-affiliaterail-com-messaging-api.js";

export type Sequence = {
  /** Prefixed id (`seq_…`) */
  id: string;
  /** @default "sequence" */
  object?: "sequence";
  /** Prefixed id (`prg_…`) */
  programId: string;
  name: string;
  status: Status1AffiliaterailComMessagingApi;
  trigger: TriggerAffiliaterailComMessagingApi;
  triggerDays: number | null;
  steps: number;
  counts: Counts;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sequenceProperties: s.Shape<Sequence> = {
  id: s.string(),
  object: s.defaulted(s.literal("sequence"), "sequence"),
  programId: s.string(),
  name: s.string(),
  status: status1AffiliaterailComMessagingApiSchema,
  trigger: triggerAffiliaterailComMessagingApiSchema,
  triggerDays: s.nullable(s.int()),
  steps: s.int(),
  counts: countsSchema,
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
  _keysMap: {
    programId: "program_id",
    triggerDays: "trigger_days",
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
};

export const sequenceInternalSchema: Schema<Sequence> = s.object<Sequence>(sequenceProperties, {
  additionalProperties: s.json(),
});

export const sequenceSchema: Schema<Sequence> = s.lazySchema(() =>
  s.object<Sequence>(
    {
      ...sequenceProperties,
      id: s.string().check(s.pattern("^(sample_)?seq_")),
      programId: s.string().check(s.pattern("^(sample_)?prg_")),
    },
    { additionalProperties: s.json() },
  ),
);
