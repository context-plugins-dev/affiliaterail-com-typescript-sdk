import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Default `discover`: matches scoring 60 and over, not saved-away, not hidden */
export const View = {
  Discover: "discover",
  Possible: "possible",
  Saved: "saved",
  Deals: "deals",
  Hidden: "hidden",
  Existing: "existing",
  Customers: "customers",
} as const;
export type View = (typeof View)[keyof typeof View] | (string & {});

export const viewSchema: EnumSchema<View> = s.enumOf<View>(View);
