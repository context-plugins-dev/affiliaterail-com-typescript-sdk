import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `replies` (the default): every thread they've written on. `needs_reply`: their message is the
 * latest and it's interested or a question. `snoozed`, or `all` for everything sent.
 */
export const ViewGetV1FinderThreads = {
  Replies: "replies",
  NeedsReply: "needs_reply",
  Snoozed: "snoozed",
  All: "all",
} as const;
export type ViewGetV1FinderThreads =
  | (typeof ViewGetV1FinderThreads)[keyof typeof ViewGetV1FinderThreads]
  | (string & {});

export const viewGetV1FinderThreadsSchema: EnumSchema<ViewGetV1FinderThreads> =
  s.enumOf<ViewGetV1FinderThreads>(ViewGetV1FinderThreads);
