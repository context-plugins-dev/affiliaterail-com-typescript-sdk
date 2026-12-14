import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Extras to include: stats */
export type IncludeGetV1ProgramsById = string | string[];

export const includeGetV1ProgramsByIdSchema: Schema<IncludeGetV1ProgramsById> =
  s.of<IncludeGetV1ProgramsById>(s.union([s.string(), s.array(s.string())]));
