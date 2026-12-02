import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { Compare, compareSchema } from "../models/compare.js";
import { Dimension, dimensionSchema } from "../models/dimension.js";
import { errorSchema, type Error } from "../models/error.js";
import { Granularity, granularitySchema } from "../models/granularity.js";
import { reportInternalSchema, type Report } from "../models/report.js";
import type { Servers } from "../servers.js";

export class Reports {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Run a report
   *
   * @remarks
   * Clicks, leads, customers, sales, refunds, revenue and commissions, cut by `dimension` over an
   * inclusive range. Rows keyed `direct` are money that arrived without a partner; filtering by
   * partner, group or tag reports that slice of the partner programme and excludes direct money.
   * The window of the same length immediately before `from` rides along as `previous_period` with a
   * basis-point `delta`, so a chart never needs two round trips; pass `compare=none` to skip it.
   * `drill_down_config` says how a row's key becomes a filter.
   *
   * **Scope:** `read`
   *
   * @returns The report
   *
   * @throws {@link Reports.GetV1ReportsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Reports(
    request: Reports.GetV1ReportsRequest,
    options?: RequestOptions,
  ): ApiPromise<Report, Reports.GetV1ReportsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/reports"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          {
            name: "dimension",
            value: request.dimension,
            schema: s.defaulted(dimensionSchema, Dimension.Partner),
          },
          { name: "from", value: request.from, schema: s.optional(s.string()) },
          { name: "to", value: request.to, schema: s.optional(s.string()) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
          { name: "group_id", value: request.groupId, schema: s.optional(s.string()) },
          { name: "tag_id", value: request.tagId, schema: s.optional(s.string()) },
          {
            name: "granularity",
            value: request.granularity,
            schema: s.defaulted(granularitySchema, Granularity.Month),
          },
          {
            name: "compare",
            value: request.compare,
            schema: s.defaulted(compareSchema, Compare.PreviousPeriod),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: reportInternalSchema },
        errorFactory: Reports.GetV1ReportsError,
      },
      options,
    );
  }
}

export namespace Reports {
  export type GetV1ReportsRequest = {
    programId: string;
    /** @default Dimension.Partner */
    dimension?: Dimension;
    /** ISO date, inclusive. Defaults to twelve months back. */
    from?: string;
    /** ISO date, inclusive. Defaults to now. */
    to?: string;
    partnerId?: string;
    groupId?: string;
    tagId?: string;
    /** Bucket size for the period dimension @default Granularity.Month */
    granularity?: Granularity;
    /**
     * `previous_period` (the default) returns the preceding window and the delta in the same
     * response
     *
     * @default Compare.PreviousPeriod
     */
    compare?: Compare;
  };

  export class GetV1ReportsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ReportsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
