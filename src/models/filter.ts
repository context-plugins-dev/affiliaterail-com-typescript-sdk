import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** One kind of reply */
export const Filter = {
  Interested: "interested",
  Questions: "questions",
  NotNow: "not_now",
  Complaints: "complaints",
  WrongPerson: "wrong_person",
  NotInterested: "not_interested",
} as const;
export type Filter = (typeof Filter)[keyof typeof Filter] | (string & {});

export const filterSchema: EnumSchema<Filter> = s.enumOf<Filter>(Filter);
