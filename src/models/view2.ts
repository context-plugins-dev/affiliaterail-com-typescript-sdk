import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `replies` (the default): every thread they've written on. `needs_reply`: their message is the
 * latest and it's interested or a question. `snoozed`, or `all` for everything sent.
 */
export const View2 = {
  Replies: "replies",
  NeedsReply: "needs_reply",
  Snoozed: "snoozed",
  All: "all",
} as const;
export type View2 = (typeof View2)[keyof typeof View2] | (string & {});

export const view2Schema: EnumSchema<View2> = s.enumOf<View2>(View2);
