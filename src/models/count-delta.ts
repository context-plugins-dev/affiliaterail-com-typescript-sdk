import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CountDelta = {
  /** current minus previous */
  absolute: number;
  /**
   * The change as basis points of the previous value: +2083 = +20.83%. Null when the previous
   * period was zero.
   */
  changeBps: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const countDeltaSchema: Schema<CountDelta> = s.object<CountDelta>(
  {
    absolute: s.int(),
    changeBps: s.nullable(s.int()),
    _keysMap: {
      changeBps: "change_bps",
    },
  },
  { additionalProperties: s.json() },
);
