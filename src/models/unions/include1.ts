import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Extras to include: stats */
export type Include1 = string | string[];

export const include1Schema: Schema<Include1> = s.of<Include1>(s.union([s.string(), s.array(s.string())]));
