/* global expect moment ReactivationOption InvalidRequestError AlteredPolicy AlterationPackage QuotePackage Application Policy generatePolicyNumber Joi RequotePolicy root */
// This file is used by the 'rp test -u' unit testing command and allows you to write and run unit tests locally.
// This file automatically get's commented out by the CLI tool when being pushed to Root.
// This ensures that it does not interfere with production execution.

const validAlterationData = {
  // valid data for alteration
};

const invalidAlterationData = {
  // invalid data for alteration
};

const examplePolicy = {
    policy_id: '6bb58321-6ff0-4219-ac4c-d962ee4bd03a',
    scheme_type: 'individual',
    created_at: '2026-06-23T09:21:02.238Z',
    created_by: {
        type: 'api_key',
        id: '5381e29b-b67c-4649-a81a-70a0798ff071',
        owner_id: '97ccec12-7ad9-45f4-b6a2-7f4b8d5034fa'
    },
    policy_number: 'DINO7935101',
    policyholder_id: '3652ed54-2fb4-4af8-a8ee-f29498957e6d',
    package_name: 'Dinosure Basic Cover',
    sum_assured: 9999800,
    base_premium: 1620,
    monthly_premium: 1620,
    billing_amount: 1620,
    billing_frequency: 'monthly',
    billing_month: null,
    billing_day: 1,
    next_billing_date: '2026-07-01T00:00:00.000Z',
    next_collection_date: '2026-07-01T00:00:00.000Z',
    start_date: '2026-06-30T00:00:00.000Z',
    end_date: null,
    cancelled_at: null,
    reason_cancelled: null,
    app_data: null,
    module: {
        type: 'dinosurecourse_silence_kanyile',
        cover_amount: 9999800,
        dinosaur_name: 'Snoopy',
        year_of_birth: 2006,
        dinosaur_colour: 'Lilac',
        dinosaur_species: 'Tyrannosaurus_Rex',
        policy_start_date: '2026-06-30T00:00:00.000Z',
        calculated_premium: 1620,
        dinosaur_reg_number: 234355,
        health_checks_up_to_date: true
    },
    product_module_id: '034ca63e-47e3-4512-9576-e71126254f73',
    product_module_definition_id: 'f04437f6-91e6-4bae-8bdb-7de8b3d9b0fe',
    beneficiaries: [],
    current_version: null,
    policy_schedule_uri: 'https://sandbox.momentum.rootprivatestack.com/v1/insurance/policies/6bb58321-6ff0-4219-ac4c-d962ee4bd03a/schedule/schedule_latest.pdf',
    schedule_versions: [],
    terms_file_id: '10f3e78c-5d7e-457b-83e2-d7d3238aaca2',
    terms_uri: 'https://sandbox.momentum.rootprivatestack.com/v1/insurance/policies/6bb58321-6ff0-4219-ac4c-d962ee4bd03a/terms/terms.pdf',
    supplementary_terms_files: [],
    claim_ids: [],
    complaint_ids: [],
    status: 'active',
    balance: 0,
    currency: 'ZAR',
    status_updated_at: '2026-06-23T09:21:02.621Z',
    updated_at: '2026-06-23T09:21:02.621Z',
    covered_people: [],
    application_id: 'b4e8a0c3-ddda-41de-8345-7b6ad25530bb',
    charges: [],
    lapse_and_ntu_prevention_end_date: null,
    lapse_and_ntu_prevention_start_date: null,
    lapse_and_ntu_prevention_reason: null,
    lapse_and_ntu_resume_reason: null,
    is_draft_product_module_definition: true
};
