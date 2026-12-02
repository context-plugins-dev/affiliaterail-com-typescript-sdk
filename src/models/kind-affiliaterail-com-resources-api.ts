import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindAffiliaterailComResourcesApi = {
  File: "file",
  Link: "link",
} as const;
export type KindAffiliaterailComResourcesApi =
  | (typeof KindAffiliaterailComResourcesApi)[keyof typeof KindAffiliaterailComResourcesApi]
  | (string & {});

export const kindAffiliaterailComResourcesApiSchema: EnumSchema<KindAffiliaterailComResourcesApi> =
  s.enumOf<KindAffiliaterailComResourcesApi>(KindAffiliaterailComResourcesApi);
