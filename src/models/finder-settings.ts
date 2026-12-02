import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { finderInboxInternalSchema, finderInboxSchema, type FinderInbox } from "./finder-inbox.js";
import { seatsSchema, type Seats } from "./seats.js";

export type FinderSettings = {
  /** @default "finder_settings" */
  object?: "finder_settings";
  plan: string;
  /** ISO-8601, UTC */
  trialEndsAt: Date | null;
  livemode: boolean;
  seats: Seats;
  inboxes: FinderInbox[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderSettingsProperties: s.Shape<FinderSettings> = {
  object: s.defaulted(s.literal("finder_settings"), "finder_settings"),
  plan: s.string(),
  trialEndsAt: s.nullable(s.dateTime()),
  livemode: s.boolean(),
  seats: seatsSchema,
  inboxes: s.array(s.lazy(() => finderInboxInternalSchema)),
  _keysMap: {
    trialEndsAt: "trial_ends_at",
  },
};

export const finderSettingsInternalSchema: Schema<FinderSettings> = s.object<FinderSettings>(
  finderSettingsProperties,
  { additionalProperties: s.json() },
);

export const finderSettingsSchema: Schema<FinderSettings> = s.lazySchema(() =>
  s.object<FinderSettings>(
    {
      ...finderSettingsProperties,
      inboxes: s.array(s.lazy(() => finderInboxSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
