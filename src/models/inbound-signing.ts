import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InboundSigning = {
  /** @default "inbound_signing" */
  object?: "inbound_signing";
  keyId: string;
  required: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inboundSigningSchema: Schema<InboundSigning> = s.object<InboundSigning>(
  {
    object: s.defaulted(s.literal("inbound_signing"), "inbound_signing"),
    keyId: s.string(),
    required: s.boolean(),
    _keysMap: {
      keyId: "key_id",
    },
  },
  { additionalProperties: s.json() },
);
