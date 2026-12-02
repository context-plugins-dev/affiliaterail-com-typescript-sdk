import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MoneyDelta = {
  /** current minus previous, integer minor units in the report's currency */
  absoluteMinor: number;
  /**
   * The change as basis points of the previous value: +2083 = +20.83%. Null when the previous
   * period was zero.
   */
  changeBps: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moneyDeltaSchema: Schema<MoneyDelta> = s.object<MoneyDelta>(
  {
    absoluteMinor: s.int(),
    changeBps: s.nullable(s.int()),
    _keysMap: {
      absoluteMinor: "absolute_minor",
      changeBps: "change_bps",
    },
  },
  { additionalProperties: s.json() },
);
