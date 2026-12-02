import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import {
  statusAffiliaterailComTaxFormsApiSchema,
  type StatusAffiliaterailComTaxFormsApi,
} from "../models/status-affiliaterail-com-tax-forms-api.js";
import { taxFormStatusListInternalSchema, type TaxFormStatusList } from "../models/tax-form-status-list.js";
import { taxFormStatusInternalSchema, type TaxFormStatus } from "../models/tax-form-status.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class TaxForms {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List tax-form statuses
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns Statuses
   *
   * @throws {@link TaxForms.GetV1TaxFormStatusesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1TaxFormStatuses(
    request: TaxForms.GetV1TaxFormStatusesRequest,
    options?: RequestOptions,
  ): ApiPromise<TaxFormStatusList, TaxForms.GetV1TaxFormStatusesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/tax_form_statuses"),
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
          {
            name: "status",
            value: request.status,
            schema: s.optional(s.lazy(() => statusAffiliaterailComTaxFormsApiSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: taxFormStatusListInternalSchema },
        errorFactory: TaxForms.GetV1TaxFormStatusesError,
      },
      options,
    );
  }

  /**
   * Retrieve a tax-form status
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The status
   *
   * @throws {@link TaxForms.GetV1TaxFormStatusesByIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1TaxFormStatusesById(
    request: TaxForms.GetV1TaxFormStatusesByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<TaxFormStatus, TaxForms.GetV1TaxFormStatusesByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/tax_form_statuses/{id}"),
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
        success: { kind: "json", schema: taxFormStatusInternalSchema },
        errorFactory: TaxForms.GetV1TaxFormStatusesByIdError,
      },
      options,
    );
  }
}

export namespace TaxForms {
  export type GetV1TaxFormStatusesRequest = {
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
    status?: StatusAffiliaterailComTaxFormsApi;
  };

  export class GetV1TaxFormStatusesError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1TaxFormStatusesError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1TaxFormStatusesByIdRequest = {
    /** Prefixed id (`tax_…`) */
    id: string;
    /** Relations to embed: partner */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1TaxFormStatusesByIdRequestSchema: Schema<GetV1TaxFormStatusesByIdRequest> = s.lazySchema(
    () =>
      s.object<GetV1TaxFormStatusesByIdRequest>({
        id: s.string().check(s.pattern("^(sample_)?tax_")),
        expand: s.optional(s.lazy(() => expandSchema)),
        include: s.optional(s.lazy(() => includeSchema)),
      }),
  );

  export class GetV1TaxFormStatusesByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1TaxFormStatusesByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
