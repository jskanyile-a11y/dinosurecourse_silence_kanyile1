// *** ROOT COMMENT *** //
// Currently this file escapes global classes, methods and libraries for which types are not available.
// This prevents red squiggles in the code editor.
// More types are in the process of being added.

enum RequesteeType {
  ApiKey = 'api_key',
  User = 'user',
  LegacyApiKey = 'legacy_api_key',
  LegacyUserApiKey = 'legacy_user_api_key',
  System = 'system',
  ProductModule = 'product_module',
  EmbedJwt = 'embed_jwt',
}

interface JSONRequestee {
  type: RequesteeType;
  id?: string;
  owner_id?: string;
}

enum Gender {
  Male = 'male',
  Female = 'female',
}

interface Identification {
  type: IdentificationType;
  number: string;
  country: string;
  expiration_date?: Moment;
}

enum Title {
  Mr = 'mr',
  Mrs = 'mrs',
  Miss = 'miss',
  Mx = 'mx',
  Sir = 'sir',
  Dr = 'dr',
  Adv = 'adv',
  Ms = 'ms',
  Prof = 'prof',
}

enum EntityType {
  Individual = 'individual',
  Company = 'company',
}

enum BeneficiaryRelationship {
  MainMember = 'main_member',
  Spouse = 'spouse',
  Parent = 'parent',
  Son = 'son',
  Daughter = 'daughter',
  AuntOrUncle = 'aunt_or_uncle',
  Grandparent = 'grandparent',
  CousinRelative = 'cousin_or_relative',
  Brother = 'brother',
  Sister = 'sister',
  Employer = 'employer',
  Policyholder = 'policyholder',
  CreditProvider = 'credit_provider',
  Cessionary = 'cessionary',
  Estate = 'estate',
  Trust = 'trust',
  GuardianFund = 'guardian_fund',
  FuneralParlour = 'funeral_parlour',
  SonInLaw = 'son_in_law',
  DaughterInLaw = 'daughter_in_law',
  MotherInLaw = 'mother_in_law',
  FatherInLaw = 'father_in_law',
  Grandchild = 'grandchild',
  NieceOrNephew = 'niece_or_nephew',
  Other = 'other',
}

enum PaymentType {
  EFT = 'eft',
  Card = 'card',
}

enum AccountType {
  Cheque = 'cheque_account',
  Savings = 'savings_account',
}

enum PolicyStatus {
  PendingInitialPayment = 'pending_initial_payment',
  Pending = 'pending',
  NotTakenUp = 'not_taken_up',
  Cancelled = 'cancelled',
  Active = 'active',
  Lapsed = 'lapsed',
  Expired = 'expired',
}

enum PolicyCancellationRequestor {
  Insurer = 'insurer',
  Client = 'client',
}

enum PolicyClientCancellationOptions {
  TooExpensive = 'Too expensive',
  AlternateProduct = 'Alternate product',
  UnhappyWithService = 'Unhappy with service',
  UnhappyWithBenefits = 'Unhappy with benefits',
  FinancialConstraints = 'Financial constraints',
  Retrenched = 'Retrenched',
  Unemployed = 'Unemployed',
  leavingTheCountry = 'Leaving the country',
  CoolingOffPeriod = 'Cooling off period',
  Other = 'Other',
}

enum PolicyInsurerCancellationOptions {
  CoolingOffPeriod = 'Cooling off period',
  DishonestClient = 'Dishonest client',
  AlteredRiskProfile = 'Altered risk profile',
  PolicyClaimed = 'Policy claimed',
}

enum ClaimStatus {
  Open = 'open',
  InReview = 'in_review',
  Acknowledged = 'acknowledged',
  PendingPayout = 'pending_payout',
  PaidOut = 'paid_out',
  Closed = 'closed',
}

enum ClaimApprovalStatus {
  Pending = 'pending',
  Approved = 'approved',
  Repudiated = 'repudiated',
  NoClaim = 'no_claim',
  Goodwill = 'goodwill',
}

enum PaymentStatus {
  Pending = 'pending',
  Submitted = 'submitted',
  Processing = 'processing',
  Failed = 'failed',
  Successful = 'successful',
  Cancelled = 'cancelled',
}

enum PaymentType {
  Premium = 'premium',
  Reversal = 'reversal',
  ClaimPayout = 'claim_payout',
  PremiumRefund = 'premium_refund',
  Other = 'other',
}

enum PaymentPremiumType {
  Recurring = 'recurring',
  Arrears = 'arrears',
  AdHoc = 'ad_hoc',
  ProRata = 'pro_rata',
  CoverPeriod = 'cover_period',
}

enum PaymentCollectionType {
  DebitOrderSameDay = 'debit_order_same_day',
  DebitOrderTwoDay = 'debit_order_two_day',
  DebitOrderOneDay = 'debit_order_one_day',
  /** @deprecated Naedo is no longer supported. Kept for backward compatibility with existing data. */
  DebitOrderNaedo = 'debit_order_naedo',
  DebitOrderDebiCheck = 'debit_order_debicheck',
  RealTimeClearing = 'real_time_clearing',
  RealTimeLine = 'real_time_line',
  Card = 'card',
  External = 'external',
  Other = 'other',
}

export enum PaymentCouponStatus {
  Pending = 'pending',
  Redeemed = 'redeemed',
  Cancelled = 'cancelled',
  Reversed = 'reversed',
}

export enum PaymentCouponType {
  Adhoc = 'ad_hoc',
  PaymentHoliday = 'payment_holiday',
}

interface Address {
  google_place_id?: string;
  geo_coordinates_latitude?: string;
  geo_coordinates_longitude?: string;
  line_1: string;
  line_2?: string;
  suburb?: string;
  city: string;
  country: string;
  area_code: string;
}

interface PaymentDetails {
  type: PaymentType;
  details: {
    bank_name: string;
    branch_code: string;
    account_type: AccountType;
    account_number: string;
  };
}

interface Beneficiary {
  beneficiary_id: string;
  policyholder_id?: string;
  first_name?: string;
  last_name?: string;
  gender?: Gender;
  id?: Identification;
  title?: Title;
  /** Date of birth in 'YYYYMMDD' format. */
  date_of_birth?: string;
  percentage: number;
  cellphone?: string;
  email?: string;
  company_name?: string;
  type?: EntityType;
  registration_number?: string;
  payment_details?: PaymentDetails;
  relationship: BeneficiaryRelationship;
}

class QuotePackageWithoutConstructor {
  /**
   * The package name.
   */
  package_name: string;

  /**
   * Must be an integer. The maximum insured value in cents.
   */
  sum_assured?: number;

  /**
   * Must be an integer. The combined risk and platform fee in cents.
   */
  base_premium: number;

  /**
   * Must be an integer. The suggested `monthly_premium` amount in cents. This is the total premium for display to the customer.
   */
  suggested_premium?: number;

  /**
   * Custom, product-specific information saved to the quote for later reference.
   */
  module: { [k: string]: any };

  /**
   * Restricted data that will only be visible to users who are NOT in a user group.
   * This can contain sensitive information that should be hidden from certain user groups.
   */
  restricted_data?: { [k: string]: any };

  /**
   * The frequency at which premium payments will be collected. See the [billing settings](https://docs.rootplatform.com/docs/billing-settings#billing-frequency) guide for more details.
   */
  billing_frequency?: 'yearly' | 'monthly' | 'once_off';

  /**
   * Should be set equal to the quote fields as received over the API (the `data` parameter of the `getQuote` function), unchanged and without any additional fields.
   */
  input_data?: { [key: string]: any };
}

class ApplicationWithoutConstructor {
  /**
   * The package name.
   */
  package_name: string;

  /**
   * Must be an integer. The maximum insured value in cents.
   */
  sum_assured?: number;

  /**
   * Must be an integer. The combined risk and platform fee in cents.
   */
  base_premium: number;

  /**
   * Must be an integer. The total monthly premium, in cents, of the application. This is the total premium that will be billed to the policyholder after the policy is issued.
   */
  monthly_premium: number;

  /**
   * Must be a string. The billing frequency on the policy
   */
  billing_frequency?: 'yearly' | 'monthly' | 'once_off';

  /**
   * Must be an integer between 1 and 31. The day of the month on which the policy will be billed.
   */
  billing_day?: number;

  /**
   * Custom, product-specific information stored against the application for later reference. Typically, at least the rating factors received at the quote stage (stored in the module object of the quote package) will be carried over and included in the application module.
   */
  module: { [key: string]: any };

  /**
   * Restricted data that will only be visible to users who are NOT in a user group.
   * This can contain sensitive information that should be hidden from certain user groups.
   */
  restricted_data?: { [key: string]: any };

  /**
   * Should be set equal to the application fields received over the API (the `data` parameter of the `getApplication` function), unchanged and without any additional fields.
   */
  input_data?: { [key: string]: any };

  /**
   * @deprecated Covered items are no longer supported by the Root platform.
   */
  covered_items?: any[];
}

interface Charge {
  /**
   * One of  `[variable, fixed, balance]`.
   * Variable charges are applied as a proportion of the total payment amount.
   * Fixed charges are applied as an absolute currency value in cents.
   * The `balance` is the balance of the payment total after all charges have been applied.
   */
  type: 'fixed' | 'variable' | 'balance';

  /**
   * The name of the charge.
   */
  name: string;

  /**
   * The description of the charge.
   */
  description?: string;

  /**
   * The charged amount. Required when type is `fixed` or `variable`, forbidden otherwise.
   * Either a proportion of the total premium (if `type` is `variable`),
   * or a currency amount in cents (if `type` is `fixed`).
   */
  amount?: number;

  /**
   * @deprecated Specifying the calculated amount here will have no effect
   */
  calculated?: number;
}

interface PaymentCharge extends Charge {
  /** The final charge amount calculated from the payment amount (integer in cents). */
  calculated: number;
}

class BasePolicy {
  /**
   * The package name.
   */
  package_name: string;

  /**
   * Must be an integer. The maximum insured value in cents.
   */
  sum_assured: number;

  /**
   * Must be an integer. The combined risk and platform fee in cents.
   */
  base_premium: number;

  /**
   * Must be an integer. The total monthly premium, in cents, that will be billed to the policyholder.
   */
  monthly_premium: number;

  /**
   * Custom, product-specific fields stored against the policy.
   * These fields can be referenced in policy documents, data exports and external integrations.
   */
  module: { [key: string]: any };

  /**
   * Restricted data that will only be visible to users who are NOT in a user group.
   * This can contain sensitive information that should be hidden from certain user groups.
   * Data in this field will be filtered out of API responses when accessed by users belonging to a user group.
   */
  restricted_data?: { [key: string]: any };

  /**
   * Whenever a premium payment is created (including reversals),
   * a breakdown of the payment amount is calculated according to the charges stored on the policy.
   * This allows the premium breakdown to be referenced in policy documents and disclosures,
   * and in the policy's payment data.
   *
   * See the [policy issue hook](https://docs.rootplatform.com/docs/policy-issue-hook#charges-and-commissions) guide for more details.
   */
  charges?: Charge[];
}

class PolicyWithoutConstructor extends BasePolicy {
  /**
   * Once the policy reaches its start date, cover commences
   * and regular collection attempts can run against the policy (provided it has an `active` status).
   * See the [Managing policies](https://docs.rootplatform.com/docs/policy-administration#policy-lifecycle) guide for more details.
   *
   * We recommend using an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string.
   */
  start_date: string | moment.Moment;

  /**
   * When the policy reaches its end date, its status will change to `expired`.
   * Cover and collections will cease. Policies with no end date do not expire.
   *
   * We recommend using an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string.
   */
  end_date?: string | moment.Moment | null;

  /**
   * @deprecated Covered items are no longer supported by the Root platform.
   */
  covered_items?: any[];

  /**
   * @deprecated Group policies are no longer supported by the Root platform.
   */
  members?: any[];

  /**
   * @deprecated Specifying the billing day here will have no effect.
   */
  billing_day?: number;

  /**
   * @deprecated Specifying the beneficiaries here will have no effect.
   */
  beneficiaries?: any[];

  /**
   * @deprecated Specifying the policy number here will have no effect.
   */
  policy_number?: string;
}

class AlterationPackageWithoutConstructor {
  /**
   * Must be an integer. The maximum insured value in cents.
   */
  sum_assured: number;

  /**
   *  Must be an integer. The total monthly premium, in cents, that will be displayed to the policyholder on the alteration package.
   */
  monthly_premium: number;

  /**
   * A description of the change to the policy.
   */
  change_description: string;

  /**
   * Must be a string. The billing frequency on the policy
   */
  billing_frequency?: 'yearly' | 'monthly' | 'once_off';

  /**
   * Custom, product-specific fields stored against the alteration package.
   * These fields can be referenced later by the `applyAlteration` function.
   */
  module: { [k: string]: any };

  /**
   * Should be set equal to the input parameters as received over the API (the `data` parameter of the `getAlteration` function),
   * unchanged and without any additional fields.
   */
  input_data: { [k: string]: any };
}

class ApplicationAlterationPackageWithoutConstructor {
  /**
   * Must be an integer. The maximum insured value in cents.
   */
  sum_assured?: number;

  /**
   * Must be an integer. The total monthly premium, in cents, that will be displayed to the policyholder on the application alteration package.
   */
  monthly_premium: number;

  /**
   * A description of the change to the application.
   */
  change_description: string;

  /**
   * Must be a string. The billing frequency on the application.
   */
  billing_frequency?: 'yearly' | 'monthly' | 'once_off';

  /**
   * Custom, product-specific fields stored against the application alteration package.
   * These fields can be referenced later by the `applyApplicationAlteration` function.
   */
  module: { [k: string]: any };

  /**
   * Should be set equal to the input parameters as received over the API (the `data` parameter of the `getApplicationAlteration` function),
   * unchanged and without any additional fields.
   */
  input_data: { [k: string]: any };
}

class ReactivationOptionWithoutConstructor {
  /**
   * The name of the reactivation option as it will appear on the dashboard,
   * and which must be passed to the [reactivate policy](https://docs.rootplatform.com/reference/reactivate-1) endpoint.
   */
  type: string;

  /**
   * The description of the reactivation option as it will appear on the dashboard.
   */
  description: string;

  /**
   * Whether reactivation is only allowed if the (negative) balance on the policy falls below a minimum absolute amount.
   *
   * If set to false, all policies can be reactivated irrespective of the arrears amount outstanding.
   */
  minimumBalanceRequired?: boolean;

  /**
   * Required if `minimumBalanceRequired` is `true`. Must be a positve integer.
   * The amount, in cents, that must be settled by the customer to allow the policy to be reactivated.
   * @example <caption>Example of requiring a `settlementAmount` equal to the policy balance, which will be negative if the policy is in arrears:</caption>
   * settlementAmount: policy.balance < 0 ? -policy.balance : 0;
   */
  settlementAmount?: number;
}

interface UpdatePolicyAction {
  name: 'update_policy';
  data: {
    /** The updated `monthly_premium` in cents. Must be an integer greater or equal to zero. */
    monthlyPremium?: number;
    /** The updated `base_premium` Must be an integer greater or equal to zero. */
    basePremium?: number;
    /** @deprecated Do not use this property */
    billingAmount?: number;
    /** The updated `sum_assured` in cents. Must be an integer greater or equal to zero. */
    sumAssured?: number;
    /** The updated `billing_day`. Must be an integer between `1` and `31` inclusive. */
    billingDay?: number;
    /** The name of the policy package. */
    packageName?: string;
    /** This will replace the entire module object on the policy. */
    module?: {
      type: string;
      [key: string]: any;
    };
  };
}

interface DebitPolicyAction {
  name: 'debit_policy';
  /** The amount to debit the policy in cents. Must be an integer greater or equal to zero. */
  amount: number;
  /** The description for the ledger entry. */
  description?: string;
}

interface CreditPolicyAction {
  name: 'credit_policy';
  /** The amount to credit the policy in cents. Must be an integer greater or equal to zero. */
  amount: number;
  /** The description for the ledger entry. */
  description?: string;
}

interface ActivatePolicyAction {
  name: 'activate_policy';
}

interface LapsePolicyAction {
  name: 'lapse_policy';
}

interface MarkPolicyNotTakenUpAction {
  name: 'mark_policy_not_taken_up';
}

interface TriggerCustomNotificationEventAction {
  name: 'trigger_custom_notification_event';
  /** The key of the custom notification event to trigger. */
  custom_event_key: string;
  /** The type of the custom notification event. */
  custom_event_type: 'policy' | 'payment' | 'payment_method' | 'claim';
  /**
   * The UUID of the policy for which to trigger the notification.
   * Required if `custom_event_type` is `policy` or `payment_method`, forbidden otherwise.
   */
  policy_id?: string;
  /**
   * The UUID of the payment for which to trigger the notification.
   * Required if `custom_event_type` is `payment`, forbidden otherwise.
   */
  payment_id?: string;
  /**
   * The UUID of the claim for which to trigger the notification.
   * Required if `custom_event_type` is `claim`, forbidden otherwise.
   */
  claim_id?: string;
}

interface CancelPolicyAction {
  name: 'cancel_policy';
  /** The party requesting the cancellation. */
  cancellation_requestor: 'insurer' | 'client';
  /**
   * The cancellation type.
   * For `client`: 'Too expensive' | 'Alternate product' | 'Unhappy with service' | 'Unhappy with benefits' | 'Financial constraints' | 'Retrenched' | 'Unemployed' | 'Leaving the country' | 'Other'
   * For `insurer`: 'Cooling off period' | 'Dishonest client' | 'Altered risk profile' | 'Policy claimed'
   */
  cancellation_type: string;
  /** The reason for cancellation. */
  reason?: string;
  /** Whether to refund the policy. */
  refund?: boolean;
}

interface ArchiveAlterationPackageAction {
  name: 'archive_alteration_package';
  /** The UUID of the alteration package to archive. */
  alteration_package_id: string;
}

/**
 * Schedule a product module function to run at a future datetime. Returned
 * from any lifecycle hook (the same way you return `update_policy` etc.).
 *
 * **Cadence guidance — read this before scheduling at scale:**
 *
 * When scheduling instructions for a large policy population (>10k policies),
 * prefer spreading `execution_datetime` across multiple 30-minute slots rather
 * than concentrating on a single one. The platform processes one slot's batch
 * per job run (the cron fires every 30 minutes); many thousands of instructions
 * in the same slot will spill into subsequent runs and may delay other
 * instructions.
 *
 * Concurrency model: instructions for the **same policy** execute serially
 * (SQS FIFO with message-group = `policy_id`). Instructions for **different
 * policies** execute in parallel up to the platform's lifecycle-hook
 * concurrency limit (default 50). Plan execution order accordingly when adding
 * multiple instructions for one policy.
 */
interface AddInstructionAction {
  name: 'add_instruction';
  /** The product module function to invoke at `execution_datetime`. */
  function_name: string;
  /**
   * Free-form payload that will be passed to the invoked function as
   * `instruction_data`. The same payload is stored on the instruction row.
   */
  module: Record<string, any>;
  /**
   * ISO 8601 datetime when the instruction should execute. Must be at least
   * 15 minutes in the future and on a 30-minute boundary (minutes 00 or 30,
   * with 00.000 seconds/milliseconds).
   */
  execution_datetime: string;
  /** Optional human-readable description. */
  description?: string;
  /**
   * When `true`, hides the instruction from standard listings.
   * Defaults to `false`. Requires the `instructions:read_hidden` permission to view.
   */
  hidden?: boolean;
  /**
   * When `true`, allows the instruction to be triggered manually via the
   * `/trigger` endpoint before `execution_datetime`. Defaults to `false`
   * when created via the `add_instruction` product module action.
   */
  manually_executable?: boolean;
  /**
   * Optional UUID of a claim to associate the instruction with. Inside a
   * claim lifecycle hook, omitting this falls back to the current claim's ID.
   */
  claim_id?: string;
}

interface CancelInstructionAction {
  name: 'cancel_instruction';
  /** The UUID of the pending instruction to cancel. */
  instruction_id: string;
}

/**
 * Bulk-cancel pending instructions by criteria. The policy is taken from the
 * lifecycle-hook context (you do not supply a policy id). Use this to clear a
 * schedule without knowing each `instruction_id` — e.g. on policy lapse or when
 * a benefit is removed.
 */
interface BulkCancelInstructionsAction {
  name: 'bulk_cancel_instructions';
  /**
   * Only cancel pending instructions for this function. When omitted, ALL
   * pending instructions for the policy are cancelled (further scoped by
   * `claim_id` if provided).
   */
  function_name?: string;
  /**
   * Only cancel pending instructions associated with this claim. Inside a claim
   * lifecycle hook, omitting this falls back to the current claim's ID. In a
   * policy lifecycle hook, omitting this matches instructions for the policy
   * regardless of claim.
   */
  claim_id?: string;
}

declare global {
  /**
   * The quote package, or array of quote packages, returned by the `getQuote` function is saved to the platform,
   * and then returned over the [create a quote](https://docs.rootplatform.com/reference/getting-a-quote-2) endpoint.
   *
   * Quote packages are designed to be low-fidelity and fast to generate,
   * and are used to generate and display new quotes rapidly on a customer-facing front-end.
   * They expire after one week.
   *
   * See the [issing policies](https://docs.rootplatform.com/docs/policy-issuing) guide and the [quote hook](https://docs.rootplatform.com/docs/quote-hook) guide for more details.
   */
  class QuotePackage extends QuotePackageWithoutConstructor {
    constructor(init: QuotePackageWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  interface PlatformQuotePackage extends QuotePackageWithoutConstructor {
    /** The unique identifier of the quote package. */
    quote_package_id: string;
    /** The unique identifier of the product module definition used to create the quote. */
    product_module_definition_id: string;
    /** ISO date indicating when the quote package was created. */
    created_at: string;
    /** The user or API key that created the quote package. */
    created_by: JSONRequestee;
    /** Three-digit currency code (e.g. `USD`) indicating the currency in which the policy will be billed. */
    currency: string;
  }

  interface PlatformPolicyholder {
    /** The unique identifier of the policyholder. */
    policyholder_id: string;
    /** Whether the policyholder is an individual or a company. */
    type: EntityType;
    initials?: string;
    first_name: string;
    middle_name?: string;
    last_name: string;
    company_name?: string;
    registration_number?: string;
    /** Date of establishment in 'YYYYMMDD' format. */
    date_of_establishment?: string;
    company_website_url?: string;
    contact_position?: string;
    subsidiary_companies?: string;
    id: Identification;
    email?: string;
    cellphone: string | null;
    phone_other: string | null;
    /** Date of birth in 'YYYYMMDD' format. */
    date_of_birth?: string;
    gender?: string;
    title?: Title;
    /** ISO date indicating when the policyholder was created. */
    created_at: string;
    /** Free-form object field for storing custom data. Typically used for integrations. */
    app_data: Record<string, any> | null;
    /** Array of policies linked to the policyholder */
    policy_ids: string[];
    created_by: JSONRequestee;
    /** The policyholder's physical address. */
    address?: Address;
    /** ISO date indicating when the policyholder was last updated. */
    updated_at: string;
  }

  /**
   * The application returned by the `getApplication` function is saved to the platform,
   * and then returned over the [create an application](https://docs.rootplatform.com/reference/create-an-application) endpoint.
   *
   * An application represents a "draft" policy, with all information captured and validated.
   * Applications persist on Root (they do not expire), and can be reviewed and managed on the Root management dashboard.
   *
   * See the [issing policies](https://docs.rootplatform.com/docs/policy-issuing) guide and the [application hook](https://docs.rootplatform.com/docs/application-hook) guide for more details.
   */
  class Application extends ApplicationWithoutConstructor {
    constructor(init: ApplicationWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  interface PlatformApplication extends ApplicationWithoutConstructor {
    /** The unique identifier of the application. */
    application_id: string;
    /** The human-readable application number. `null` for applications created before application numbers were introduced. */
    application_number?: string | null;
    /** The unique identifier of the policyholder linked to the application. */
    policyholder_id: string;
    /** The unique identifier of the quote package linked to the application. */
    quote_package_id: string;
    /** The unique identifier of the product module definition linked to the application. */
    product_module_definition_id: string;
    /** ISO date indicating when the application was created. */
    created_at: string;
    /** The user or API key that created the application. */
    created_by: JSONRequestee;
    /** Three-digit currency code (e.g. `USD`) indicating the currency in which the policy will be billed. */
    currency: string;
    /** The unique identifier of the payment method linked to the application. */
    payment_method_id?: string;
    /** The frequency at which premium payments will be collected. */
    billing_frequency: 'yearly' | 'monthly' | 'once_off';
    /** (Yearly billing only) The month in which the policy will be billed. */
    billing_month?: number;
    /** The day of the month the policy will be billed. */
    billing_day?: number;
    /** Whether the application is `pending`, `issued`, or `cancelled`. */
    status: 'pending' | 'issued' | 'cancelled';
    /** ISO date when the application was cancelled, if applicable. */
    cancelled_at?: string | null;
    /** Reason the application was cancelled. */
    reason_cancelled?: string | null;
    cancellation_requestor?: 'client' | 'insurer' | null;
    cancellation_type?: string | null;
    /** Beneficiaries added to the application */
    beneficiaries?: Beneficiary[];
    /** @deprecated */
    type?: 'requote' | 'new_policy';
  }

  /**
   * The policy object returned by the `getPolicy` function is saved to the platform,
   * and returned over the [issue a policy](https://docs.rootplatform.com/reference/issue-a-policy-1) endpoint.
   *
   * A policy represents a binding insurance agreement.
   * Parameters stored on the policy can be referenced in custom notifications,
   * policy documents, data exports and external integrations.
   *
   * See the [issing policies](https://docs.rootplatform.com/docs/policy-issuing) guide and the [policy issue hook](https://docs.rootplatform.com/docs/policy-issue-hook) guide for more details.
   */
  class Policy extends PolicyWithoutConstructor {
    constructor(init: PolicyWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  interface PlatformPolicy extends PolicyWithoutConstructor {
    /** The unique identifier of the policy. */
    policy_id: string;
    /** @deprecated */
    scheme_type: 'individual';
    /** ISO date indicating when the policy was created. */
    created_at: string;
    /** The user or API key that created the policy. */
    created_by: JSONRequestee;
    /** A human-readable policy identifier. */
    policy_number: string;
    /** The unique identifier of the policyholder linked to the policy. */
    policyholder_id: string;
    /**  The amount, in cents, that will be billed on the next billing run. */
    billing_amount: number;
    /** The frequency at which premium payments will be collected. */
    billing_frequency: 'yearly' | 'monthly' | 'once_off';
    /** (Yearly billing only) The month in which the policy will be billed. */
    billing_month?: number;
    /** The day of the month the policy will be billed. */
    billing_day?: number;
    /** ISO date indicating the next date the policy premium will be raised. */
    next_billing_date?: string;
    /** ISO date indicating the next date the policy premium will be collected. */
    next_collection_date?: string;
    /** ISO date indicating when cover and billing start. */
    start_date: string;
    /** ISO date indicating when the policy will expire. */
    end_date: string | null;
    /** ISO date indicating when the policy was cancelled. */
    cancelled_at: string | null;
    /** Reason policy was cancelled */
    reason_cancelled: string | null;
    /** Free-form object field for storing custom data. Typically used for integrations. */
    app_data: Record<string, any> | null;
    /** The unique identifier of the product module used to issue the policy. */
    product_module_id: string;
    /** The unique identifier of the product module definition used to issue the policy. */
    product_module_definition_id: string;
    /** Beneficiaries added to the policy. */
    beneficiaries?: Beneficiary[];
    schedule_versions: { version: number; created_at: string }[];
    current_version: number | null;
    terms_uri: string;
    policy_schedule_uri: string;
    policy_welcome_letter_uri: string;
    policy_certificate_uri: string;
    /** Array of unique identifiers of the claims opened against the policy. */
    claim_ids: string[];
    /** Array of unique identifiers of the complaints opened against the policy. */
    complaint_ids: string[];
    /** The policy status. See the [managing policies](https://docs.rootplatform.com/docs/policy-administration#policy-lifecycle) guide. */
    status: PolicyStatus;
    /** The balance on the policy ledger in cents. */
    balance: number;
    /** Three-digit currency code (e.g. `USD`) indicating the currency in which the policy is billed. */
    currency: string;
    /** The unique identifier of the payment method linked to the policy. */
    payment_method_id?: string;
    /** ISO date indicating when the policy status was last updated. */
    status_updated_at: string;
    /** ISO date indicating when the policy was last updated. */
    updated_at: string;
    /** @deprecated */
    covered_people: any[];
    /** The unique identifier of the applications used to issue the policy. */
    application_id?: string;
    cancellation_requestor?: PolicyCancellationRequestor;
    cancellation_type?: PolicyClientCancellationOptions | PolicyInsurerCancellationOptions;
    /** Array of charges applied as a breadkdown to any premium payments. */
    charges: Charge[];
    /** The unique identifier of the DebiCheck mandate linked to the policy. */
    debicheck_mandate_id?: string;
  }

  interface PlatformClaim {
    /** The unique identifier of the claim. */
    claim_id: string;
    /** Human readable claim identifier. */
    claim_number: string;
    /** ISO date indicating when the claim was created. */
    created_at: string;
    /** Indicates at what stage of the process the claim is between being opened and finalized. */
    claim_status: ClaimStatus;
    claimant: {
      first_name?: string;
      last_name?: string;
      id_number?: string;
      cellphone?: string;
      email?: string;
      relationship?: string;
    } | null;
    /** Relates to the outcome of the claim assessment. */
    approval_status: ClaimApprovalStatus;
    /** The unique identifier of the policy linked to the claim. */
    policy_id?: string;
    /** @deprecated */
    member_id?: string;
    /** @deprecated */
    covered_item_id?: string;
    /** The unique identifier of the policyholder linked to the claim. */
    policyholder_id?: string;
    /** @deprecated Use claims blocks instead */
    incident_type?: string;
    /** @deprecated Use claims blocks instead */
    incident_cause?: string;
    /** @deprecated Use claims blocks instead */
    incident_date?: string;
    /** Free-form object field for storing custom data. Typically used for integrations. */
    app_data?: Record<string, any>;
    /** @deprecated Use claims blocks instead */
    module_data?: string;
    /** @deprecated Use claims blocks instead */
    requested_amount?: string;
    /** @deprecated Use claims blocks instead */
    granted_amount?: string;
    rejection_reason?: string;
    /** The user or API key that created the claim. */
    created_by: JSONRequestee;
    /** Three-digit currency code (e.g. `USD`) indicating the currency in which the claim is to be paid out. */
    currency: string;
    /** ISO date indicating when the claim was last updated. */
    updated_at: string;
    /** @deprecated */
    member: string;
    /**
     * Used to store custom claim data.
     * Configured per product module as part of the [claims workflow](https://docs.rootplatform.com/docs/claims-workflow).
     */
    block_states?: Record<string, any>;
  }

  /**
   * An instruction represents a product module function scheduled to run at a
   * specific future datetime. Instructions are dispatched by a cron job that
   * runs every 30 minutes, picking up all pending rows whose
   * `execution_datetime` has passed.
   *
   * See the [instructions guide](https://docs.rootplatform.com/docs/instructions)
   * for the full lifecycle (pending → queued → executed → successful/failed).
   */
  interface PlatformInstruction {
    /** The unique identifier of the instruction. */
    instruction_id: string;
    organization_id: string;
    /**
     * The module this instruction will execute against. `module_type`
     * discriminates the domain (product module or collection module).
     */
    module_id: string;
    module_type: 'product_module' | 'collection_module';
    /**
     * The policy this instruction is associated with. Product-module
     * functions only ever receive product-module instructions, which always
     * carry a policy (collection-module instructions never invoke
     * product-module code), so this is always set here.
     */
    policy_id: string;
    /**
     * The claim this instruction is associated with, if any. When set, the
     * claim is also passed as the `claim` argument to the executed function.
     */
    claim_id: string | null;
    /** ISO 8601 datetime when the instruction is/was scheduled to execute. */
    execution_datetime: string;
    /**
     * Lifecycle status.
     *   * `pending` — created but not yet picked up by the scheduler
     *   * `queued` — the scheduler has dispatched it to the execution queue
     *   * `executed` — the function has been invoked (this is the status
     *     visible to the function while it runs)
     *   * `successful` — the function executed without error
     *   * `failed` — the function threw, or a platform sweep marked it failed
     *   * `cancelled` — manually cancelled before execution
     */
    status: 'pending' | 'queued' | 'executed' | 'successful' | 'failed' | 'cancelled';
    /**
     * The free-form payload supplied at creation. Identical to `instruction_data`
     * passed as a separate argument to the executed function.
     */
    module: Record<string, any>;
    /** The product module function invoked by this instruction. */
    function_name: string;
    /** Optional human-readable description supplied at creation. */
    description: string | null;
    environment: 'sandbox' | 'production';
    /** When `true`, hidden from standard listings (requires `instructions:read_hidden`). */
    hidden: boolean;
    /** When `true`, can be manually triggered via the `/trigger` endpoint. */
    manually_executable: boolean;
    /**
     * Populated when `status` is `failed` and the failure was caused by a
     * platform-detected condition (a sweep or a missing function). Null for
     * other function-level errors, which surface in the product module run log
     * instead.
     *   * `stale` — `execution_datetime` was >24h past when the cron ran
     *   * `stuck_in_queued` — sat in `queued` >30min, likely SQS loss or worker crash
     *   * `stuck_in_executed` — sat in `executed` >30min, i.e. the worker began
     *     execution but died before recording a terminal status. The sweeper
     *     marked it failed; re-execution requires creating a fresh instruction.
     *   * `function_not_found` — the named `function_name` is not defined on
     *     the product module's published code. The platform writes a user-
     *     facing log entry to the run so authors see it in the workbench logs.
     *
     * Note: transient infrastructure / invocation failures (Lambda SDK error,
     * execution service 5xx, network timeout) are NOT recorded as a terminal
     * `failure_reason`. They are retried via the SQS redelivery / dead-letter
     * path; if redeliveries are exhausted the stuck-queued sweep marks the row
     * `failed` with `stuck_in_queued`.
     */
    failure_reason: 'stale' | 'stuck_in_queued' | 'stuck_in_executed' | 'function_not_found' | null;
    /**
     * UUID of the `product_module_code_runs` row that recorded this
     * instruction's execution. Populated for executed/successful/failed rows;
     * null for pending/queued/cancelled rows. Use it to deep-link to the full
     * execution log at
     * `/product-modules/{product_module_id}/runs/{product_module_code_run_id}/log-items`
     * — useful especially when `failure_reason` is null (function-level
     * error) for inspecting the underlying exception or log output.
     */
    product_module_code_run_id: string | null;
    created_at: string;
    created_by: JSONRequestee;
    updated_at: string;
    updated_by: JSONRequestee | null;
    executed_at: string | null;
    executed_by: JSONRequestee | null;
    cancelled_at: string | null;
    cancelled_by: JSONRequestee | null;
    /** When the instruction transitioned to `queued`. Null if it never queued. */
    queued_at: string | null;
    /** When the instruction transitioned to `successful`. Null otherwise. */
    successful_at: string | null;
    /** When the instruction transitioned to `failed`. Null otherwise. */
    failed_at: string | null;
  }

  /**
   * **Instruction functions** are product module functions invoked at their
   * scheduled `execution_datetime` by the platform's scheduling job (runs every
   * 30 minutes). The function
   * name is whatever was supplied as `function_name` when the instruction was
   * created (via either `POST /instructions` or the
   * `add_instruction` product module action).
   *
   * Expected signature:
   *
   * ```ts
   * async function yourInstructionFunction(args: InstructionFunctionArgs):
   *   Promise<ProductModuleAction[] | undefined>;
   * ```
   *
   * The return value follows the standard product-module-action pattern: an
   * array of `ProductModuleAction` objects for the platform to execute, or
   * `undefined` / no return for a no-op.
   *
   * @example
   * ```ts
   * async function reset_benefit_home_contents_theft({ policy, instruction_data, instruction }: InstructionFunctionArgs) {
   *   const benefitKey = instruction_data.benefit_key;
   *   return [{
   *     name: 'update_policy_module_data',
   *     data: { [benefitKey]: { remaining_claims: 1, remaining_cover_amount: 50000 } },
   *   }];
   * }
   * ```
   *
   * See the [instructions guide](https://docs.rootplatform.com/docs/instructions)
   * for the full lifecycle.
   */
  interface InstructionFunctionArgs {
    /** The full policy that owns this instruction. */
    policy: PlatformPolicy;
    /** The full policyholder linked to the policy. */
    policyholder: PlatformPolicyholder;
    /**
     * The full claim — present only when the instruction was created with a
     * `claim_id`. Policy-only instructions do not receive this argument.
     */
    claim?: PlatformClaim;
    /**
     * The free-form payload supplied as `module` at instruction creation.
     * Equivalent to `instruction.module` — provided as a separate argument
     * for convenience (matches the legacy in-PM-code naming).
     */
    instruction_data: Record<string, any>;
    /** The full instruction row, including audit fields and current status. */
    instruction: PlatformInstruction;
  }

  /**
   * Defining the reactivation options allows you to configure how the [reactivate policy](https://docs.rootplatform.com/reference/reactivate-1) endpoint will work for your product. These reactivation options will be displayed on the Root management dashboard.
   *
   * See the [reactivation hook](https://docs.rootplatform.com/docs/reactivation-hook) guide for more details.
   */
  class ReactivationOption extends ReactivationOptionWithoutConstructor {
    constructor(init: ReactivationOptionWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  /**
   * The alteration package returned by the `getAlteration` function is saved to the platform
   * and then returned over the [create an alteration package](https://docs.rootplatform.com/reference/create-an-alteration-package-1) endpoint.
   *
   * The alteration package serves as a preview, for review by the policyholder,
   * of the changes to be applied to the policy.
   *
   * See the [alteration hooks](https://docs.rootplatform.com/docs/alteration-hooks) guide for more details.
   */
  class AlterationPackage extends AlterationPackageWithoutConstructor {
    constructor(init: AlterationPackageWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  interface PlatformAlterationPackage extends AlterationPackageWithoutConstructor {
    /** The unique identifier of the alteration package. */
    alteration_package_id: string;
    /** The unique identifier of the organisation to which the alteration package belongs. */
    organisation_id: string;
    /** ISO date indicating when the alteration package was created. */
    created_at: string;
    /** The user or API key that created the alteration package. */
    created_by: JSONRequestee;
    /** Three-digit currency code (e.g. `USD`). */
    currency: string;
    status: 'pending';
    product_module_definition_id: string;
    /** The unique identifier of the policy to which the alteration package is to be applied. */
    policy_id: string;
    product_module_definition_alteration_hook_id: string;
    alteration_hook?: {
      product_module_definition_alteration_hook_id: string;
      product_module_definition_id: string;
      schema_id: string;
      key: string;
      name: p.name;
      created_at: string;
      created_by: JSONRequestee;
    };
  }

  /**
   * The parameters included on the altered policy object
   * will be applied to as changes to the policy by the Root platform.
   *
   * This object is not returned from the [apply alteration package](https://docs.rootplatform.com/reference/apply-alteration-package-1) endpoint. Instead, the alteration package is returned with a status of `applied`.
   *
   * See the [alteration hooks](https://docs.rootplatform.com/docs/alteration-hooks) guide for more details.
   */
  class AlteredPolicy extends BasePolicy {
    /**
     * Defaults to the existing policy start date.
     * The policy start date can only be changed using an alteration hook
     * if both the existing start date and the new start date are in the future.
     *
     * We recommend using an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string.
     */
    start_date?: string | moment.Moment;
    /**
     * Defaults to the existing policy end date. When the policy reaches its end date,
     * its status will change to `expired`. Cover and collections will cease.
     * Policies with no end date do not expire.
     *
     * We recommend using an [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string.
     */
    end_date?: string | moment.Moment | null;

    /**
     * Defaults to the existing billing frequency
     * Must be a string. The billing frequency on the policy
     */
    billing_frequency?: 'yearly' | 'monthly' | 'once_off';

    /**
     * @deprecated This parameter will have no effect.
     */
    input_data?: { [k: string]: any };

    constructor(init: AlteredPolicy) {
      Object.assign(this, init);
    }
  }

  /**
   * The application alteration package returned by the `getApplicationAlteration` function is saved to the platform
   * and then returned over the create an application alteration package endpoint.
   *
   * The application alteration package serves as a preview, for review by the policyholder,
   * of the changes to be applied to the application.
   */
  class ApplicationAlterationPackage extends ApplicationAlterationPackageWithoutConstructor {
    constructor(init: ApplicationAlterationPackageWithoutConstructor) {
      Object.assign(this, init);
    }
  }

  interface PlatformApplicationAlterationPackage extends ApplicationAlterationPackageWithoutConstructor {
    /** The unique identifier of the application alteration package. */
    alteration_package_application_id: string;
    /** The unique identifier of the organisation to which the application alteration package belongs. */
    organization_id: string;
    /** ISO date indicating when the application alteration package was created. */
    created_at: string;
    /** The user or API key that created the application alteration package. */
    created_by: JSONRequestee;
    /** Three-digit currency code (e.g. `USD`). */
    currency: string;
    status: 'pending';
    /** The unique identifier of the application to which the alteration package belongs. */
    application_id: string;
    /** The key of the alteration hook used to create this alteration package. */
    alteration_hook_key: string;
  }

  /**
   * The parameters included on the altered application object
   * will be applied as changes to the application by the Root platform.
   *
   * This object is not returned from the apply application alteration package endpoint.
   * Instead, the application alteration package is returned with a status of `applied`.
   */
  class AlteredApplication {
    /**
     * The package name.
     */
    package_name: string;

    /**
     * Must be an integer. The maximum insured value in cents.
     */
    sum_assured?: number;

    /**
     * Must be an integer. The combined risk and platform fee in cents.
     */
    base_premium: number;

    /**
     * Must be an integer. The total monthly premium, in cents, that will be billed to the policyholder.
     */
    monthly_premium: number;

    /**
     * Custom, product-specific fields stored against the application.
     */
    module: { [key: string]: any };

    /**
     * Must be a string. The billing frequency on the application.
     */
    billing_frequency?: 'yearly' | 'monthly' | 'once_off';

    constructor(init: AlteredApplication) {
      Object.assign(this, init);
    }
  }

  type ProductModuleAction =
    | UpdatePolicyAction
    | DebitPolicyAction
    | CreditPolicyAction
    | ActivatePolicyAction
    | LapsePolicyAction
    | MarkPolicyNotTakenUpAction
    | TriggerCustomNotificationEventAction
    | CancelPolicyAction
    | ArchiveAlterationPackageAction
    | AddInstructionAction
    | CancelInstructionAction
    | BulkCancelInstructionsAction;

  interface PlatformPayment {
    /** The unique identifier of the payment. */
    payment_id: string;
    /** The unique identifier of the policy linked to the payment. */
    policy_id: string;
    /** The unique identifier of the payment method used to make the payment. */
    payment_method_id: string;
    status: PaymentStatus;
    /** The amount of the payment (integer in cents). */
    amount: string;
    description?: string;
    /** Unique external reference of the payment. */
    external_ref?: string;
    /** Customer reference for the payment */
    customer_ref?: string;
    /** ISO date indicating when the payment was created. */
    created_at: string;
    /** The user or API key that created the payment. */
    created_by: JSONRequestee;
    /** ISO date indicating when the payment was last updated. */
    updated_at: string;
    /**
     * ISO date. The target date for the payment to go off the customer’s card or bank account.
     * Typically the same as `billing_date`,
     * but may be earlier or later if `billing_date` falls on a bank holiday or Sunday.
     */
    payment_date: string;
    /** ISO date. The date that the system first attempts to collect the payment from the customer's card or bank account.
     * Typically the same as the `payment_date`, but can be earlier for certain payment methods.
     */
    action_date: string;
    /** The customer's chosen payment date, as specified by the `billing_day` property on the policy. */
    billing_date: string;
    payment_type: PaymentType;
    premium_type?: PaymentPremiumType;
    failure_reason?: string;
    /** The unique identifier of the payment that this payment is a retry of. */
    retry_of?: string;
    /** Three-digit currency code (e.g. `USD`). */
    currency: string;
    /** The number of times the payment has been retried (including the current retry payment). */
    retry_number: number | null;
    /** The payment amount net of any charges. */
    net_amount?: number;
    finalized_at?: string;
    finalized_by?: JSONRequestee;
    collection_type?: PaymentCollectionType;
    payment_batch_id?: string;
    /** The unique identifier of the payment that this payment is a reversal of. */
    reversal_of_payment_id?: string;
    /** @deprecated Naedo is no longer supported. This field will always be undefined for new payments. */
    naedo_tracking_days?: string[];
    /** Free-form object field for storing custom data. Typically used for integrations. */
    app_data: Record<string, any> | null;
    charges: PaymentCharge[];
    raw_response: Record<string, any> | null;
  }

  interface PaymentCouponInsert {
    /**
     * Payment coupons of type `payment_holiday` are redeemed in lieu of one recurring premium payment.
     * `ad_hoc` payment coupons directly credit the policy ledger with the specified amount.
     */
    type: string;
    /** ISO date. Required if the payment coupon is of type `payment_holiday`. */
    redeemable_from?: string;
    /** ISO date. Required if the payment coupon is of type `payment_holiday`. */
    redeemable_to?: string;
    /** Required if the payment coupon is of type `ad_hoc`. */
    amount?: number;
    reason?: string;
  }

  interface PlatformPaymentCoupon extends PaymentCouponInsert {
    /** The unique identifier of the payment coupon. */
    payment_coupon_id: string;
    /** The unique identifier of the policy linked to the payment coupon. */
    policy_id: string;
    status: PaymentCouponStatus;
    /** ISO date. The date the payment coupon was redeemed. */
    payment_date?: string;
    /** ISO date. The `billing_date` of the payment that the payment coupon was redeemed in lieu of. */
    billing_date?: string;
    /** ISO date. The date the payment coupon was created. */
    created_at: string;
    /** The user or API key that created the payment coupon. */
    created_by: JSONRequestee;
  }

  interface BillingChange {
    /** Whether the new start date will be applied to the policy immediately, or deferred to a later date. */
    defer_update: boolean;
    /** ISO date. The date on which the start date change will be applied, if the update is deferred. */
    defer_update_until?: string;
    /** The new policy billing day. */
    billing_day?: number;
    /** (Annual policies only) The new policy billing month. */
    billing_month?: number;
    /** ISO date. The new policy start date. */
    start_date: string;
    ledger_adjustments: Array<{
      /** The unique identifier of the policy linked to the ledger adjustment. */
      policy_id: string;
      /** The unique identifier of organization the policy belongs to. */
      organization_id: string;
      environment: 'sandbox' | 'production';
      /** The amount of the ledger adjustment (integer in cents). */
      amount: number;
      description?: string;
      /** Three-digit currency code (e.g. `USD`). */
      currency: string;
      data_import_id?: string;
      /** The resulting policy balance after the ledger adjustment (integer in cents). */
      balance?: number;
    }>;
    /** The policy balance (integer in cents). */
    current_balance: number;
    /** The policy's monhtly premium (integer in cents). */
    monthly_premium: number;
  }

  /**
   * @deprecated Use [alteration hooks](https://docs.rootplatform.com/docs/alteration-hooks) instead.
   */
  class RequotePolicy {
    constructor(init: any) {
      Object.assign(this, init);
    }
  }

  /**
   * @deprecated Throw a standard JavaScript Error instead.
   */
  class InvalidRequestError extends Error {
    constructor(message) {
      super();
      this.name = this.constructor.name;
      this.message = message;
    }
  }

  /**
   * @deprecated Throw a standard JavaScript Error instead.
   */
  class ValidationError extends Error {
    constructor(fields) {
      super();
      this.name = this.constructor.name;
      this.message = 'Validation failed';
      this.fields = fields;
    }
  }

  // Root SDK types
  interface RootSDKSendMailParams {
    /** The email subject line. */
    subject: string;
    /** The email body in MJML format. */
    mjml: string;
    /** The recipient details. */
    to: {
      email: string;
      name?: string;
      type?: 'to' | 'cc' | 'bcc';
    };
    /** The sender details. */
    from: {
      email: string;
      name?: string;
    };
    /** Optional policy ID to link the email to. */
    policyId?: string;
  }

  interface RootSDKPaymentFilters {
    /** Filter by payment statuses. */
    statuses?: PaymentStatus[];
    /** Filter payments from this date onwards (ISO date string). */
    paymentDateFrom?: string;
  }

  interface RootSDKPagination {
    /** The maximum number of results to return (max 1000). */
    limit?: number;
    /** The number of results to skip. */
    offset?: number;
  }

  interface RootSDKPolicyFilters {
    /** Filter by policy numbers. */
    policyNumbers?: string[];
    /** Filter by policyholder identification number. */
    policyholderIdentificationNumber?: string;
  }

  interface RootSDKPaymentCouponFilters {
    /** Filter by payment coupon statuses. */
    status?: PaymentCouponStatus[];
    /** Filter by payment coupon types. */
    type?: PaymentCouponType[];
    /** Filter coupons redeemable on this date (ISO date string). */
    redeemableOn?: string;
    /** Filter coupons expired on this date (ISO date string). */
    expiredOn?: string;
    /** Filter coupons updated after this date (ISO date string). */
    updatedAfter?: string;
    /** Filter coupons updated before this date (ISO date string). */
    updatedTo?: string;
  }

  interface RootSDKPaymentCouponInsert {
    /** The type of payment coupon: 'payment_holiday' or 'ad_hoc'. */
    type: PaymentCouponType;
    /** ISO date. Required if the payment coupon is of type 'payment_holiday'. */
    redeemableFrom?: string;
    /** ISO date. Required if the payment coupon is of type 'payment_holiday'. */
    redeemableTo?: string;
    /** The amount in cents. Required if the payment coupon is of type 'ad_hoc'. */
    amount?: number;
    /** Optional reason for the payment coupon. */
    reason?: string;
  }

  interface RootSDKRedeemPaymentCouponAction {
    /** ISO date. The payment date for redemption. */
    paymentDate: string;
    /** ISO date. The billing date for redemption. */
    billingDate?: string;
  }

  interface RootSDKPaymentCouponInclude {
    /** Include the linked policy in the response. */
    policy?: boolean;
  }

  interface RootSDKOrganizationUserFilters {
    /** Search users by name or email. */
    search?: string;
    /** Filter users by role ID. */
    roleId?: string;
  }

  interface RootSDKOrganizationUser {
    user_id: string;
    first_name: string;
    last_name: string;
    email: string;
    organization_role_id?: string;
    organization_role_name?: string;
  }

  interface RootSDKSecretKey {
    secret_key_id: string;
    type: string;
    key: string;
    created_at: string;
  }

  interface RootSDKDataStoreEntity {
    data_store_entity_id: string;
    key: string;
    data: Record<string, any>;
    created_at: string;
    updated_at: string;
  }

  type RootSDKCustomNotificationEventType = 'policy' | 'payment' | 'payment_method' | 'claim';

  interface RootSDKPoliciesNamespace {
    /**
     * Retrieves a policy by its unique identifier.
     * @param policyId - The UUID of the policy.
     * @returns The policy object.
     */
    getPolicy(policyId: string): Promise<PlatformPolicy>;

    /**
     * Retrieves all events for a specific policy.
     * @param policyId - The UUID of the policy.
     * @returns An array of policy events.
     */
    getPolicyEvents(policyId: string): Promise<any[]>;

    /**
     * Retrieves policies matching the specified filters.
     * @param params - Filter and pagination options.
     * @returns An array of policies.
     */
    getPolicies(params: { filters?: RootSDKPolicyFilters; pagination?: RootSDKPagination }): Promise<PlatformPolicy[]>;

    /**
     * Sends a custom email.
     * @param data - The email configuration.
     */
    sendMail(data: RootSDKSendMailParams): Promise<void>;

    /**
     * Retrieves payments for a specific policy.
     * @param policyId - The UUID of the policy.
     * @param params - Optional filter and pagination options.
     * @returns An array of payments.
     */
    getPolicyPayments(
      policyId: string,
      params?: {
        filters?: RootSDKPaymentFilters;
        pagination?: RootSDKPagination;
      },
    ): Promise<PlatformPayment[]>;

    /**
     * Counts payments for a specific policy.
     * @param policyId - The UUID of the policy.
     * @param params - Optional filter options.
     * @returns The number of payments.
     */
    countPolicyPayments(
      policyId: string,
      params?: {
        filters: RootSDKPaymentFilters;
      },
    ): Promise<number>;

    /**
     * Retrieves payment coupons for a specific policy.
     * @param params - The query parameters including policyId, filters, includes, and pagination.
     * @returns An array of payment coupons.
     */
    getPaymentCoupons(params: {
      policyId: string;
      filters?: RootSDKPaymentCouponFilters;
      includes?: RootSDKPaymentCouponInclude;
      pagination?: RootSDKPagination;
    }): Promise<PlatformPaymentCoupon[]>;

    /**
     * Creates payment coupons for a specific policy.
     * @param params - The policy ID and array of payment coupons to create.
     * @returns An array of created payment coupons.
     */
    createPaymentCoupons(params: {
      policyId: string;
      newPaymentCoupons: RootSDKPaymentCouponInsert[];
    }): Promise<PlatformPaymentCoupon[]>;

    /**
     * Cancels a payment coupon.
     * @param params - The policy ID and payment coupon ID.
     * @returns The cancelled payment coupon.
     */
    cancelPaymentCoupon(params: { policyId: string; paymentCouponId: string }): Promise<PlatformPaymentCoupon>;

    /**
     * Redeems a payment coupon.
     * @param params - The payment coupon ID and redemption action details.
     * @returns The redeemed payment coupon.
     */
    redeemPaymentCoupon(params: {
      paymentCouponId: string;
      action: RootSDKRedeemPaymentCouponAction;
    }): Promise<PlatformPaymentCoupon>;

    /**
     * Reverses a payment coupon.
     * @param params - The payment coupon ID to reverse.
     * @returns The reversed payment coupon.
     */
    reversePaymentCoupon(params: { paymentCouponId: string }): Promise<PlatformPaymentCoupon>;
  }

  interface RootSDKDataStoresNamespace {
    /**
     * Access a data store by key.
     * @param key - The data store key.
     * @returns An object with methods to query the data store.
     */
    store(key: string): {
      /**
       * Finds all entities in the data store.
       * @returns An array of data store entities.
       */
      find(): Promise<RootSDKDataStoreEntity[]>;
    };
  }

  interface RootSDKNotificationsNamespace {
    /**
     * Triggers a custom notification event.
     * @param params - The event configuration.
     */
    triggerCustomEvent(params: {
      /** The key of the custom notification event to trigger. */
      customEventKey: string;
      /** The type of entity the event is for. */
      customEventType: RootSDKCustomNotificationEventType;
      /** The UUID of the entity (policy, payment, or claim). */
      id: string;
    }): Promise<void>;
  }

  interface RootSDKSecretKeysNamespace {
    /**
     * Retrieves a secret key by its type.
     * @param params - The secret key type.
     * @returns The secret key object.
     */
    getSecretKeyByType(params: { type: string }): Promise<RootSDKSecretKey>;
  }

  interface RootSDKOrganizationsNamespace {
    /**
     * Retrieves users for the current organization.
     * @param params - Optional filter and pagination options.
     * @returns An array of organization users.
     */
    getUsers(params?: {
      filters?: RootSDKOrganizationUserFilters;
      pagination?: RootSDKPagination;
    }): Promise<RootSDKOrganizationUser[]>;
  }

  type RootSDKTaskType = 'ad_hoc' | 'scheduled' | 'automated';
  type RootSDKTaskReferenceType = 'policy' | 'claim' | 'complaint' | 'application' | 'quote';

  interface RootSDKCreateTaskParams {
    type: RootSDKTaskType;
    name: string;
    description?: string;
    priority: string;
    status?: string;
    assignedToUserId?: string;
    assignedToGroupId?: string;
    referenceType?: RootSDKTaskReferenceType;
    referenceId?: string;
    dueDate?: string;
    slaHours?: number;
    triggerKey?: string;
    dedupeKey?: string;
  }

  interface RootSDKTask {
    task_id: string;
    task_number: string;
    type: RootSDKTaskType;
    name: string;
    status: string;
    priority: string;
    reference_type?: RootSDKTaskReferenceType;
    reference_id?: string;
    created_at: string;
    updated_at: string;
  }

  interface RootSDKTasksNamespace {
    /**
     * Creates a task from product-module code.
     * @param data - The task details.
     * @returns The created task.
     */
    createTask(data: RootSDKCreateTaskParams): Promise<RootSDKTask>;
  }

  /**
   * The Root SDK client provides methods to interact with the Root platform API
   * from within product module code.
   *
   * All methods are asynchronous and return Promises that must be awaited.
   */
  interface RootSDKClient {
    /** Methods for interacting with policies, payments, and related entities. */
    policies: RootSDKPoliciesNamespace;
    /** Methods for interacting with data stores. */
    dataStores: RootSDKDataStoresNamespace;
    /** Methods for triggering custom notifications. */
    notifications: RootSDKNotificationsNamespace;
    /** Methods for retrieving secret keys. */
    secretKeys: RootSDKSecretKeysNamespace;
    /** Methods for retrieving organization users. */
    organizations: RootSDKOrganizationsNamespace;
    /** Methods for creating tasks. */
    tasks: RootSDKTasksNamespace;
  }

  /**
   * The Root SDK client instance.
   *
   * Use this to interact with the Root platform API from within product module code.
   * All methods are asynchronous and must be awaited.
   */
  var root: RootSDKClient;

  // Root helpers
  var createUuid: any;

  /**
   * @deprecated The Root platform will automatically generate a unique policy number.
   */
  var generatePolicyNumber: any;

  // External libraries
  var Joi: any;
  var fetch: any;
  var momentTimezone: any;

  // Node built-ins
  var Buffer: any;
  var process: {
    env: {
      ENVIRONMENT: string;
      ORGANIZATION_ID: string;
      ORGANIZATION_TIMEZONE: string;
      API_BASE_URL: string;
      API_TOKEN: string;
    };
  };
}

export {};
