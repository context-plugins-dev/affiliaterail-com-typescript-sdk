import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { riskFlagListInternalSchema, type RiskFlagList } from "../models/risk-flag-list.js";
import {
  riskFlagResolveInternalSchema,
  riskFlagResolveSchema,
  type RiskFlagResolve,
} from "../models/risk-flag-resolve.js";
import { riskFlagInternalSchema, type RiskFlag } from "../models/risk-flag.js";
import {
  status1AffiliaterailComRiskApiSchema,
  type Status1AffiliaterailComRiskApi,
} from "../models/status1-affiliaterail-com-risk-api.js";
import type { Servers } from "../servers.js";

export class Risk {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List risk flags
   *
   * @remarks
   * Highest severity first, newest first within one. `evidence` carries what the check saw. New
   * flags are created by the risk checks, which run on plans with fraud monitoring; history stays
   * readable on every plan.
   *
   * **Scope:** `read`
   *
   * @returns Risk flags
   *
   * @throws {@link Risk.GetV1RiskFlagsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1RiskFlags(
    request: Risk.GetV1RiskFlagsRequest,
    options?: RequestOptions,
  ): ApiPromise<RiskFlagList, Risk.GetV1RiskFlagsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/risk_flags"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => status1AffiliaterailComRiskApiSchema)),
          },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: riskFlagListInternalSchema },
        errorFactory: Risk.GetV1RiskFlagsError,
      },
      options,
    );
  }

  /**
   * Retrieve a risk flag
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The risk flag
   *
   * @throws {@link Risk.GetV1RiskFlagsByIdError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1RiskFlagsById(
    request: Risk.GetV1RiskFlagsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<RiskFlag, Risk.GetV1RiskFlagsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/risk_flags/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: riskFlagInternalSchema },
        errorFactory: Risk.GetV1RiskFlagsByIdError,
      },
      options,
    );
  }

  /**
   * Resolve a risk flag
   *
   * @remarks
   * Closes the flag as `resolved` (acted on) or `dismissed` (false alarm). The note is required: it
   * is the audit trail for why a fraud signal was waved through or acted on, and the change lands
   * in the audit log naming your API key.
   *
   * **Scope:** `write`
   *
   * @returns The closed flag
   *
   * @throws {@link Risk.PostV1RiskFlagsByIdResolveError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1RiskFlagsByIdResolve(
    request: Risk.PostV1RiskFlagsByIdResolveRequest,
    options?: RequestOptions,
  ): ApiPromise<RiskFlag, Risk.PostV1RiskFlagsByIdResolveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/risk_flags/{id}/resolve"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: riskFlagResolveInternalSchema },
      },
      {
        success: { kind: "json", schema: riskFlagInternalSchema },
        errorFactory: Risk.PostV1RiskFlagsByIdResolveError,
      },
      options,
    );
  }
}

export namespace Risk {
  export type GetV1RiskFlagsRequest = {
    programId: string;
    status?: Status1AffiliaterailComRiskApi;
    partnerId?: string;
    /** 1 to 100, default 50 */
    limit?: string;
    offset?: string;
  };

  export class GetV1RiskFlagsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1RiskFlagsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1RiskFlagsByIdRequest = {
    id: string;
  };

  export const getV1RiskFlagsByIdRequestSchema: Schema<GetV1RiskFlagsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1RiskFlagsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?rsk_")),
    }),
  );

  export class GetV1RiskFlagsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1RiskFlagsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1RiskFlagsByIdResolveRequest = {
    id: string;
    body: RiskFlagResolve;
  };

  export const postV1RiskFlagsByIdResolveRequestSchema: Schema<PostV1RiskFlagsByIdResolveRequest> =
    s.lazySchema(() =>
      s.object<PostV1RiskFlagsByIdResolveRequest>({
        id: s.string().check(s.pattern("^(sample_)?rsk_")),
        body: riskFlagResolveSchema,
      }),
    );

  export class PostV1RiskFlagsByIdResolveError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1RiskFlagsByIdResolveError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
