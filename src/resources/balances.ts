import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import { balanceListInternalSchema, type BalanceList } from "../models/balance-list.js";
import { balanceInternalSchema, type Balance } from "../models/balance.js";
import { errorSchema, type Error } from "../models/error.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Balances {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List balances
   *
   * @remarks
   * One row per partner per currency: `pending_minor` (earned, inside the hold), `due_minor`
   * (payable now), `paid_minor` (sent). Ordered by partner then currency; the cursor is a balance
   * id.
   *
   * **Scope:** `read`
   *
   * @returns Balances
   *
   * @throws {@link Balances.GetV1BalancesError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Balances(
    request: Balances.GetV1BalancesRequest,
    options?: RequestOptions,
  ): ApiPromise<BalanceList, Balances.GetV1BalancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/balances"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
          { name: "currency", value: request.currency, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: balanceListInternalSchema },
        errorFactory: Balances.GetV1BalancesError,
      },
      options,
    );
  }

  /**
   * Retrieve a balance
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The balance
   *
   * @throws {@link Balances.GetV1BalancesByIdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1BalancesById(
    request: Balances.GetV1BalancesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Balance, Balances.GetV1BalancesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/balances/{id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: balanceInternalSchema },
        errorFactory: Balances.GetV1BalancesByIdError,
      },
      options,
    );
  }
}

export namespace Balances {
  export type GetV1BalancesRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    partnerId?: string;
    currency?: string;
  };

  export class GetV1BalancesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1BalancesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1BalancesByIdRequest = {
    id: string;
    /** Relations to embed: partner */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export class GetV1BalancesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1BalancesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
