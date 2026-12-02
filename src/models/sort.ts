import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Default `fit`: best score first */
export const Sort = {
  Fit: "fit",
  Audience: "audience",
  Relevance: "relevance",
  Published: "published",
  Discovered: "discovered",
} as const;
export type Sort = (typeof Sort)[keyof typeof Sort] | (string & {});

export const sortSchema: EnumSchema<Sort> = s.enumOf<Sort>(Sort);
