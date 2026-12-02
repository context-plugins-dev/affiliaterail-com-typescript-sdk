import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAffiliaterailComProgramsApi = {
  Active: "active",
  Paused: "paused",
} as const;
export type StatusAffiliaterailComProgramsApi =
  | (typeof StatusAffiliaterailComProgramsApi)[keyof typeof StatusAffiliaterailComProgramsApi]
  | (string & {});

export const statusAffiliaterailComProgramsApiSchema: EnumSchema<StatusAffiliaterailComProgramsApi> =
  s.enumOf<StatusAffiliaterailComProgramsApi>(StatusAffiliaterailComProgramsApi);
