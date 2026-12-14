import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSequence = {
  Active: "active",
  Paused: "paused",
} as const;
export type StatusSequence = (typeof StatusSequence)[keyof typeof StatusSequence] | (string & {});

export const statusSequenceSchema: EnumSchema<StatusSequence> = s.enumOf<StatusSequence>(StatusSequence);
