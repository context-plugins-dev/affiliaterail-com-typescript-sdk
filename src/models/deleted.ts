import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Deleted = {
  /** Prefixed id (`part_…`) */
  id: string;
  object: string;
  /** @default "True" */
  deleted?: "True";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const deletedProperties: s.Shape<Deleted> = {
  id: s.string(),
  object: s.string(),
  deleted: s.defaulted(s.literal("True"), "True"),
};

export const deletedInternalSchema: Schema<Deleted> = s.object<Deleted>(deletedProperties, {
  additionalProperties: s.json(),
});

export const deletedSchema: Schema<Deleted> = s.lazySchema(() =>
  s.object<Deleted>(
    {
      ...deletedProperties,
      id: s.string().check(s.pattern("^(sample_)?part_")),
    },
    { additionalProperties: s.json() },
  ),
);
