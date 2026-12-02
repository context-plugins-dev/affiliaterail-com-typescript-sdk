import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status1AffiliaterailComMessagingApi = {
  Active: "active",
  Paused: "paused",
} as const;
export type Status1AffiliaterailComMessagingApi =
  | (typeof Status1AffiliaterailComMessagingApi)[keyof typeof Status1AffiliaterailComMessagingApi]
  | (string & {});

export const status1AffiliaterailComMessagingApiSchema: EnumSchema<Status1AffiliaterailComMessagingApi> =
  s.enumOf<Status1AffiliaterailComMessagingApi>(Status1AffiliaterailComMessagingApi);
