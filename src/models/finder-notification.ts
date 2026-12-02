import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FinderNotification = {
  /** Prefixed id (`fnt_…`) */
  id: string;
  /** @default "finder_notification" */
  object?: "finder_notification";
  kind: string;
  title: string;
  detail: string;
  /** A path in the app */
  href: string;
  /** ISO-8601, UTC */
  readAt: Date | null;
  /** ISO-8601, UTC */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderNotificationProperties: s.Shape<FinderNotification> = {
  id: s.string(),
  object: s.defaulted(s.literal("finder_notification"), "finder_notification"),
  kind: s.string(),
  title: s.string(),
  detail: s.string(),
  href: s.string(),
  readAt: s.nullable(s.dateTime()),
  createdAt: s.dateTime(),
  _keysMap: {
    readAt: "read_at",
    createdAt: "created_at",
  },
};

export const finderNotificationInternalSchema: Schema<FinderNotification> = s.object<FinderNotification>(
  finderNotificationProperties,
  { additionalProperties: s.json() },
);

export const finderNotificationSchema: Schema<FinderNotification> = s.lazySchema(() =>
  s.object<FinderNotification>(
    {
      ...finderNotificationProperties,
      id: s.string().check(s.pattern("^(sample_)?fnt_")),
    },
    { additionalProperties: s.json() },
  ),
);
