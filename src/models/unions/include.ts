import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Nothing to include on this resource */
export type Include = string | string[];

export const includeSchema: Schema<Include> = s.of<Include>(s.union([s.string(), s.array(s.string())]));
