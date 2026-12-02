import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Relations to embed: partner, group */
export type Expand = string | string[];

export const expandSchema: Schema<Expand> = s.of<Expand>(s.union([s.string(), s.array(s.string())]));
