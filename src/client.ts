import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ApiKeys } from "./resources/api-keys.js";
import { Applications } from "./resources/applications.js";
import { Balances } from "./resources/balances.js";
import { Clicks } from "./resources/clicks.js";
import { CommissionRules } from "./resources/commission-rules.js";
import { Commissions } from "./resources/commissions.js";
import { Coupons } from "./resources/coupons.js";
import { Customers } from "./resources/customers.js";
import { Groups } from "./resources/groups.js";
import { Links } from "./resources/links.js";
import { Messaging } from "./resources/messaging.js";
import { Partners } from "./resources/partners.js";
import { PayoutBatches } from "./resources/payout-batches.js";
import { Payouts } from "./resources/payouts.js";
import { Programs } from "./resources/programs.js";
import { RecruitAffiliatesAi } from "./resources/recruit-affiliates-ai.js";
import { RecruitAffiliatesWebhooks } from "./resources/recruit-affiliates-webhooks.js";
import { Referrals } from "./resources/referrals.js";
import { Reports } from "./resources/reports.js";
import { Resources } from "./resources/resources.js";
import { Risk } from "./resources/risk.js";
import { Sales } from "./resources/sales.js";
import { Tags } from "./resources/tags.js";
import { TaxForms } from "./resources/tax-forms.js";
import { WebhookEndpoints } from "./resources/webhook-endpoints.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Operations tagged API keys across 2 of this provider's published API definitions:
 * affiliaterail-com-docs-openapi.json, affiliaterail-com-openapi.json. Each path carries the
 * servers of the definition it was published in.
 */
export class AffiliaterailComClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #apiKeys?: ApiKeys;
  #applications?: Applications;
  #balances?: Balances;
  #clicks?: Clicks;
  #commissionRules?: CommissionRules;
  #commissions?: Commissions;
  #coupons?: Coupons;
  #customers?: Customers;
  #groups?: Groups;
  #links?: Links;
  #messaging?: Messaging;
  #partners?: Partners;
  #payoutBatches?: PayoutBatches;
  #payouts?: Payouts;
  #programs?: Programs;
  #recruitAffiliatesWebhooks?: RecruitAffiliatesWebhooks;
  #recruitAffiliatesAi?: RecruitAffiliatesAi;
  #referrals?: Referrals;
  #reports?: Reports;
  #resources?: Resources;
  #risk?: Risk;
  #sales?: Sales;
  #tags?: Tags;
  #taxForms?: TaxForms;
  #webhookEndpoints?: WebhookEndpoints;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AFFILIATERAIL_COM_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AffiliaterailComClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get apiKeys(): ApiKeys {
    return (this.#apiKeys ??= new ApiKeys(this.#rawClient, this.#servers, this.#auth));
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get balances(): Balances {
    return (this.#balances ??= new Balances(this.#rawClient, this.#servers, this.#auth));
  }

  get clicks(): Clicks {
    return (this.#clicks ??= new Clicks(this.#rawClient, this.#servers, this.#auth));
  }

  get commissionRules(): CommissionRules {
    return (this.#commissionRules ??= new CommissionRules(this.#rawClient, this.#servers, this.#auth));
  }

  get commissions(): Commissions {
    return (this.#commissions ??= new Commissions(this.#rawClient, this.#servers, this.#auth));
  }

  get coupons(): Coupons {
    return (this.#coupons ??= new Coupons(this.#rawClient, this.#servers, this.#auth));
  }

  get customers(): Customers {
    return (this.#customers ??= new Customers(this.#rawClient, this.#servers, this.#auth));
  }

  get groups(): Groups {
    return (this.#groups ??= new Groups(this.#rawClient, this.#servers, this.#auth));
  }

  get links(): Links {
    return (this.#links ??= new Links(this.#rawClient, this.#servers, this.#auth));
  }

  get messaging(): Messaging {
    return (this.#messaging ??= new Messaging(this.#rawClient, this.#servers, this.#auth));
  }

  get partners(): Partners {
    return (this.#partners ??= new Partners(this.#rawClient, this.#servers, this.#auth));
  }

  get payoutBatches(): PayoutBatches {
    return (this.#payoutBatches ??= new PayoutBatches(this.#rawClient, this.#servers, this.#auth));
  }

  get payouts(): Payouts {
    return (this.#payouts ??= new Payouts(this.#rawClient, this.#servers, this.#auth));
  }

  get programs(): Programs {
    return (this.#programs ??= new Programs(this.#rawClient, this.#servers, this.#auth));
  }

  get recruitAffiliatesWebhooks(): RecruitAffiliatesWebhooks {
    return (this.#recruitAffiliatesWebhooks ??= new RecruitAffiliatesWebhooks(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get recruitAffiliatesAi(): RecruitAffiliatesAi {
    return (this.#recruitAffiliatesAi ??= new RecruitAffiliatesAi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get referrals(): Referrals {
    return (this.#referrals ??= new Referrals(this.#rawClient, this.#servers, this.#auth));
  }

  get reports(): Reports {
    return (this.#reports ??= new Reports(this.#rawClient, this.#servers, this.#auth));
  }

  get resources(): Resources {
    return (this.#resources ??= new Resources(this.#rawClient, this.#servers, this.#auth));
  }

  get risk(): Risk {
    return (this.#risk ??= new Risk(this.#rawClient, this.#servers, this.#auth));
  }

  get sales(): Sales {
    return (this.#sales ??= new Sales(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get taxForms(): TaxForms {
    return (this.#taxForms ??= new TaxForms(this.#rawClient, this.#servers, this.#auth));
  }

  get webhookEndpoints(): WebhookEndpoints {
    return (this.#webhookEndpoints ??= new WebhookEndpoints(this.#rawClient, this.#servers, this.#auth));
  }
}
