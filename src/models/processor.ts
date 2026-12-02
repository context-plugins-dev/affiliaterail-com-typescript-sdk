import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Processor = {
  Stripe: "stripe",
  Paddle: "paddle",
  Chargebee: "chargebee",
  Manual: "manual",
  Api: "api",
} as const;
export type Processor = (typeof Processor)[keyof typeof Processor] | (string & {});

export const processorSchema: EnumSchema<Processor> = s.enumOf<Processor>(Processor);
