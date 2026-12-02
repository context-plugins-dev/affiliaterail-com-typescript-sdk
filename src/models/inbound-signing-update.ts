import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InboundSigningUpdate = {
  required: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundSigningUpdateSchema: Schema<InboundSigningUpdate> = s.object<InboundSigningUpdate>(
  {
    required: s.boolean(),
  },
  { additionalProperties: s.json() },
);
