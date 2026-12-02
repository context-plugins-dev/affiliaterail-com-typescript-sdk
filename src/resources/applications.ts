import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { applicationListInternalSchema, type ApplicationList } from "../models/application-list.js";
import {
  applicationRejectInternalSchema,
  applicationRejectSchema,
  type ApplicationReject,
} from "../models/application-reject.js";
import { applicationInternalSchema, type Application } from "../models/application.js";
import { errorSchema, type Error } from "../models/error.js";
import { statusSchema, type Status } from "../models/status.js";
import { expandSchema, type Expand } from "../models/unions/expand.js";
import { includeSchema, type Include } from "../models/unions/include.js";
import type { Servers } from "../servers.js";

export class Applications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List applications
   *
   * @remarks
   * A real object with history: who applied, when, what they answered, who decided and why.
   *
   * **Scope:** `read`
   *
   * @returns Applications
   *
   * @throws {@link Applications.GetV1ApplicationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1Applications(
    request: Applications.GetV1ApplicationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ApplicationList, Applications.GetV1ApplicationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/applications"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "program_id", value: request.programId, schema: s.string() },
          { name: "limit", value: request.limit, schema: s.optional(s.string()) },
          { name: "starting_after", value: request.startingAfter, schema: s.optional(s.string()) },
          { name: "ending_before", value: request.endingBefore, schema: s.optional(s.string()) },
          { name: "expand[]", value: request.expand, schema: s.optional(s.lazy(() => expandSchema)) },
          { name: "include[]", value: request.include, schema: s.optional(s.lazy(() => includeSchema)) },
          { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusSchema)) },
          { name: "partner_id", value: request.partnerId, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: applicationListInternalSchema },
        errorFactory: Applications.GetV1ApplicationsError,
      },
      options,
    );
  }

  /**
   * Retrieve an application
   *
   * @remarks
   * **Scope:** `read`
   *
   * @returns The application
   *
   * @throws {@link Applications.GetV1ApplicationsByIdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getV1ApplicationsById(
    request: Applications.GetV1ApplicationsByIdRequest,
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.GetV1ApplicationsByIdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/applications/{id}"),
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
        success: { kind: "json", schema: applicationInternalSchema },
        errorFactory: Applications.GetV1ApplicationsByIdError,
      },
      options,
    );
  }

  /**
   * Approve an application
   *
   * @remarks
   * The partner becomes active, the reviewer and time are recorded, `application.approved` and
   * `affiliate.confirmed` fire, and the applicant gets the approval email with your overrides and
   * sending domain. Refused when the application was already decided, or when your plan's revenue
   * meter blocks new approvals.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The approved application
   *
   * @throws {@link Applications.PostV1ApplicationsByIdApproveError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1ApplicationsByIdApprove(
    request: Applications.PostV1ApplicationsByIdApproveRequest,
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.PostV1ApplicationsByIdApproveError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/applications/{id}/approve"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: applicationInternalSchema },
        errorFactory: Applications.PostV1ApplicationsByIdApproveError,
      },
      options,
    );
  }

  /**
   * Reject an application
   *
   * @remarks
   * The partner is declined and told why: your `reason` reaches them word for word, and a blank one
   * falls back to the program's default sentence. `application.rejected` fires.
   *
   * **Scope:** `partners:write` (or `write`)
   *
   * @returns The rejected application
   *
   * @throws {@link Applications.PostV1ApplicationsByIdRejectError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1ApplicationsByIdReject(
    request: Applications.PostV1ApplicationsByIdRejectRequest,
    options?: RequestOptions,
  ): ApiPromise<Application, Applications.PostV1ApplicationsByIdRejectError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/applications/{id}/reject"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => applicationRejectInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: applicationInternalSchema },
        errorFactory: Applications.PostV1ApplicationsByIdRejectError,
      },
      options,
    );
  }
}

export namespace Applications {
  export type GetV1ApplicationsRequest = {
    /** Required on every list */
    programId: string;
    /** 1 to 100, default 25 */
    limit?: string;
    /** Object id; returns the page after it (older) */
    startingAfter?: string;
    /** Object id; returns the page before it (newer) */
    endingBefore?: string;
    /** Relations to embed: partner, group */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
    status?: Status;
    partnerId?: string;
  };

  export class GetV1ApplicationsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ApplicationsError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type GetV1ApplicationsByIdRequest = {
    /** Prefixed id (`app_…`) */
    id: string;
    /** Relations to embed: partner, group */
    expand?: Expand;
    /** Nothing to include on this resource */
    include?: Include;
  };

  export const getV1ApplicationsByIdRequestSchema: Schema<GetV1ApplicationsByIdRequest> = s.lazySchema(() =>
    s.object<GetV1ApplicationsByIdRequest>({
      id: s.string().check(s.pattern("^(sample_)?app_")),
      expand: s.optional(s.lazy(() => expandSchema)),
      include: s.optional(s.lazy(() => includeSchema)),
    }),
  );

  export class GetV1ApplicationsByIdError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetV1ApplicationsByIdError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1ApplicationsByIdApproveRequest = {
    /** Prefixed id (`app_…`) */
    id: string;
  };

  export const postV1ApplicationsByIdApproveRequestSchema: Schema<PostV1ApplicationsByIdApproveRequest> =
    s.lazySchema(() =>
      s.object<PostV1ApplicationsByIdApproveRequest>({
        id: s.string().check(s.pattern("^(sample_)?app_")),
      }),
    );

  export class PostV1ApplicationsByIdApproveError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1ApplicationsByIdApproveError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type PostV1ApplicationsByIdRejectRequest = {
    /** Prefixed id (`app_…`) */
    id: string;
    body?: ApplicationReject;
  };

  export const postV1ApplicationsByIdRejectRequestSchema: Schema<PostV1ApplicationsByIdRejectRequest> =
    s.lazySchema(() =>
      s.object<PostV1ApplicationsByIdRejectRequest>({
        id: s.string().check(s.pattern("^(sample_)?app_")),
        body: s.optional(s.lazy(() => applicationRejectSchema)),
      }),
    );

  export class PostV1ApplicationsByIdRejectError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1ApplicationsByIdRejectError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
