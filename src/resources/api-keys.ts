import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorSchema, type Error } from "../models/error.js";
import { inboundSigningUpdateSchema, type InboundSigningUpdate } from "../models/inbound-signing-update.js";
import { inboundSigningSchema, type InboundSigning } from "../models/inbound-signing.js";
import type { Servers } from "../servers.js";

export class ApiKeys {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Require signed requests for this key
   *
   * @remarks
   * Applies to the key making the call. With `required: true`, every later request with this key
   * must carry a valid `Rail-Signature` header: `t=,v1=` where the secret is the full API key
   * string. Five-minute tolerance. `required: false` turns the requirement off; a signature sent
   * voluntarily is always verified either way.
   *
   * **Scope:** `write`
   *
   * @returns The setting as stored
   *
   * @throws {@link ApiKeys.PostV1InboundSigningError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AffiliaterailComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  postV1InboundSigning(
    request: ApiKeys.PostV1InboundSigningRequest,
    options?: RequestOptions,
  ): ApiPromise<InboundSigning, ApiKeys.PostV1InboundSigningError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/inbound_signing"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: inboundSigningUpdateSchema },
      },
      {
        success: { kind: "json", schema: inboundSigningSchema },
        errorFactory: ApiKeys.PostV1InboundSigningError,
      },
      options,
    );
  }
}

export namespace ApiKeys {
  export type PostV1InboundSigningRequest = {
    body: InboundSigningUpdate;
  };

  export class PostV1InboundSigningError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Declared<"error5", Error>
      | Declared<"error6", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<PostV1InboundSigningError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 403, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error4", decode: { kind: "json", schema: errorSchema } },
      { on: 422, kind: "error5", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error6", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
