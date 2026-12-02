import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Balance = {
  /** `bal_<partner_id>_<currency>` */
  id: string;
  /** @default "balance" */
  object?: "balance";
  /** Prefixed id (`part_…`) */
  partnerId: string;
  /** ISO-4217 */
  currency: string;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  pendingMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  dueMinor: number;
  /** Integer minor units (cents, pence). Never a float, never a string. */
  paidMinor: number;
  /** ISO-8601, UTC */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const balanceProperties: s.Shape<Balance> = {
  id: s.string(),
  object: s.defaulted(s.literal("balance"), "balance"),
  partnerId: s.string(),
  currency: s.string(),
  pendingMinor: s.int(),
  dueMinor: s.int(),
  paidMinor: s.int(),
  updatedAt: s.dateTime(),
  _keysMap: {
    partnerId: "partner_id",
    pendingMinor: "pending_minor",
    dueMinor: "due_minor",
    paidMinor: "paid_minor",
    updatedAt: "updated_at",
  },
};

export const balanceInternalSchema: Schema<Balance> = s.object<Balance>(balanceProperties, {
  additionalProperties: s.json(),
});

export const balanceSchema: Schema<Balance> = s.lazySchema(() =>
  s.object<Balance>(
    {
      ...balanceProperties,
      partnerId: s.string().check(s.pattern("^(sample_)?part_")),
      currency: s.string().check(s.minLength(3), s.maxLength(3)),
    },
    { additionalProperties: s.json() },
  ),
);
