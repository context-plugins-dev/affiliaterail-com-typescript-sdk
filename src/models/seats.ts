import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Seats = {
  used: number;
  members: number;
  pending: number;
  cap: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const seatsSchema: Schema<Seats> = s.object<Seats>(
  {
    used: s.int(),
    members: s.int(),
    pending: s.int(),
    cap: s.nullable(s.int()),
  },
  { additionalProperties: s.json() },
);
