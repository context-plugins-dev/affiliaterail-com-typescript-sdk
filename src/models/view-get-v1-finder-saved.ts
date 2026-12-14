import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Default `saved` */
export const ViewGetV1FinderSaved = {
  Saved: "saved",
  Deals: "deals",
  Hidden: "hidden",
} as const;
export type ViewGetV1FinderSaved =
  | (typeof ViewGetV1FinderSaved)[keyof typeof ViewGetV1FinderSaved]
  | (string & {});

export const viewGetV1FinderSavedSchema: EnumSchema<ViewGetV1FinderSaved> =
  s.enumOf<ViewGetV1FinderSaved>(ViewGetV1FinderSaved);
