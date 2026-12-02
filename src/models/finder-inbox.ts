import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderInbox = {
  /** Prefixed id (`fin_…`) */
  id: string;
  /** @default "finder_inbox" */
  object?: "finder_inbox";
  address: string;
  state: string;
  kind: string | null;
  /** ISO-8601, UTC */
  connectedAt: Date;
  disconnectedAt: string | null;
  disconnectReason: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderInboxProperties: s.Shape<FinderInbox> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_inbox"), "finder_inbox"),
  address: s.string(),
  state: s.string(),
  kind: s.nullable(s.string()),
  connectedAt: s.dateTime(),
  disconnectedAt: s.nullable(s.string()),
  disconnectReason: s.nullable(s.string()),
  _keysMap: {
    connectedAt: "connected_at",
    disconnectedAt: "disconnected_at",
    disconnectReason: "disconnect_reason",
  },
};

export const finderInboxInternalSchema: Schema<FinderInbox> = s.object<FinderInbox>(finderInboxProperties, {
  additionalProperties: s.json(),
});

export const finderInboxSchema: Schema<FinderInbox> = s.lazySchema(() =>
  s.object<FinderInbox>(
    {
      ...finderInboxProperties,
      id: s.string().check(s.pattern("^(sample_)?fin_")),
    },
    { additionalProperties: s.json() },
  ),
);
