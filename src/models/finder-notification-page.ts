import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  finderNotificationInternalSchema,
  finderNotificationSchema,
  type FinderNotification,
} from "./finder-notification.js";

export type FinderNotificationPage = {
  data: FinderNotification[];
  /** True when `next_cursor` fetches more */
  hasMore: boolean;
  /** Every object matching the filters, ignoring the cursor */
  totalCount: number;
  /** Pass as `cursor` with the same filters to get the next page. Null on the last page. */
  nextCursor: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const finderNotificationPageProperties: s.Shape<FinderNotificationPage> = {
  data: s.array(s.lazy(() => finderNotificationInternalSchema)),
  hasMore: s.boolean(),
  totalCount: s.int(),
  nextCursor: s.nullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    totalCount: "total_count",
    nextCursor: "next_cursor",
  },
};

export const finderNotificationPageInternalSchema: Schema<FinderNotificationPage> =
  s.object<FinderNotificationPage>(finderNotificationPageProperties, { additionalProperties: s.json() });

export const finderNotificationPageSchema: Schema<FinderNotificationPage> = s.lazySchema(() =>
  s.object<FinderNotificationPage>(
    {
      ...finderNotificationPageProperties,
      data: s.array(s.lazy(() => finderNotificationSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
