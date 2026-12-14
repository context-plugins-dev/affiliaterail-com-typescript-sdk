import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindActor = {
  Member: "member",
  System: "system",
} as const;
export type KindActor = (typeof KindActor)[keyof typeof KindActor] | (string & {});

export const kindActorSchema: EnumSchema<KindActor> = s.enumOf<KindActor>(KindActor);
