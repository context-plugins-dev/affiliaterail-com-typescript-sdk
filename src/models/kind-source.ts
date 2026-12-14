import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindSource = {
  List: "list",
  Stage: "stage",
  Segment: "segment",
} as const;
export type KindSource = (typeof KindSource)[keyof typeof KindSource] | (string & {});

export const kindSourceSchema: EnumSchema<KindSource> = s.enumOf<KindSource>(KindSource);
