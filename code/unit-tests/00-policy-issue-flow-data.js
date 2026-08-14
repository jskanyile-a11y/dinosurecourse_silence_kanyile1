/* global expect moment ReactivationOption InvalidRequestError AlteredPolicy AlterationPackage QuotePackage Application Policy generatePolicyNumber Joi RequotePolicy root */

// This file is used by the 'rp test -u' unit testing command and allows you to write and run unit tests locally.
// This file automatically get's commented out by the CLI tool when being pushed to Root.
// This ensures that it does not interfere with production execution.

// Example quote data
const quoteData = {
  // quote-data
};

// Example application data
const applicationData = () => ({
  policyholder_id: '9614f07e-98fe-42be-9420-92370631dd54',
  type: "individual",
  initials: null,
  first_name: 'Anne',
  middle_name: null,
  last_name: 'Andrews',
  id: {
    type: 'id',
    number: 7602068096080,
    country: 'ZA',
  },
  email: 'test@root.co.za',
  cellphone: null,
  phone_other: null,
  date_of_birth: moment().subtract(50, 'year').format('YYYYMMDD'),
  gender: 'Male',
  title: 'mr',
  created_at: '2023-11-01T08:22:28.231Z',
  app_data: null,
  policy_ids: ['448e6b84-ab5c-43eb-a138-2a91bc1adac6'],
  created_by: {
    type: 'user',
    id: '66101fd9-c1c2-4468-8d01-eadd6e063e35',
  },
  address: {
    line_1: '7 Long Street',
    line_2: 'Big Apartment',
    suburb: 'CBD',
    city: 'Cape Town',
    country: 'ZA',
    area_code: '8001',
  },
  updated_at: '2023-11-14T12:47:20.628Z',
});

const validPayload = () => ({
  dinosaur_name: 'Rexy',
  dinosaur_colour: 'Midnight blue',
  dinosaur_reg_number: 123456
});

const ValidQuoteData = () => ({
  policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
  cover_amount: 90000*100,
  year_of_birth: new Date().getFullYear() - 20,
  dinosaur_species: "Tyrannosaurus_Rex",
  health_checks_up_to_date: false
});

const ValidalterationData = () => ({
  cover_amount: 50000*100
});
