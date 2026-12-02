import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** How a row's `key` becomes a filter on the report and list endpoints */
export type DrillDownConfig = {
  field: string;
  filterType: string;
  valueProp: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const drillDownConfigSchema: Schema<DrillDownConfig> = s.object<DrillDownConfig>(
  {
    field: s.string(),
    filterType: s.string(),
    valueProp: s.string(),
    _keysMap: {
      filterType: "filter_type",
      valueProp: "value_prop",
    },
  },
  { additionalProperties: s.json() },
);
