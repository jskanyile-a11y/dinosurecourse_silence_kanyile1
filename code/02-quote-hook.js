/**
 * Validates the quote request data.
 * @param {Record<string, any>} data The data received in the body of the
 *     [Create a quote](https://docs.rootplatform.com/reference/getting-a-quote-2) request
 *     (without the `type` property).
 * @return {{error: any; result: any}} The [validation result](https://joi.dev/api/?v=12.1.0#validatevalue-schema-options-callback).
 *    If there are no errors, the `value` property will contain the validated data, which is passed to `getQuote`.
 * @see {@link https://docs.rootplatform.com/docs/quote-hook Quote hook}
 */


const validateQuoteRequest = (data) => {
  
  const currentYear = new Date().getFullYear();
  const today = new Date();
  const maxStartDate = new Date();
  maxStartDate.setDate(today.getDate() + 60);

  const validationResult = Joi.validate(
    data,
    Joi.object()
      .keys({
        // keys and validation
        // Q1: Policy start date within next 60 days
        policy_start_date: Joi.date()
          .min(today)
          .max(maxStartDate)
          .required(),
        // Q2: Cover amount between R10,000 and R100,000
        cover_amount: Joi.number()
        .min(1000000)
        .max(10000000)
        .required(),
        // Q3: Year of birth within last 50 years
        year_of_birth: Joi.number()
          .min(currentYear - 50)
          .max(currentYear)
          .required(),
        // Q4: Dinosaur species must be one of the allowed list
        dinosaur_species: Joi.string()
          .valid('Tyrannosaurus_Rex', 'Stegosaurus', 'Velociraptor', 'Brachiosaurus','Diplodocus', 'Iguanodon')
          .required(),
        // Q5: Health checks up to date (boolean)
        health_checks_up_to_date: Joi.boolean().required(),
      })
      .required()
      .options({ abortEarly: false }),
  );
  return validationResult;
};

/**
 * Generates an array of quote packages from the quote request data.
 * @param {Record<string, any>} data The validated data returned by `validateQuoteRequest` as `result.value`.
 * @return {Promise<QuotePackage[]>} The quote package(s) that will be returned by the
 *     [Create a quote](https://docs.rootplatform.com/reference/getting-a-quote-2) endpoint.
 * @see {@link https://docs.rootplatform.com/docs/quote-hook Quote hook}
 */
// getQuote.js

const getQuote = async (data) => {

  const premium = calculatePremium(data);

  const quotePackage = new QuotePackage({
    // Standard fields
    package_name: "Dinosure Basic Cover",

    sum_assured: data.cover_amount,   // cents

    base_premium: premium,            // cents
    suggested_premium: premium,       // cents

    billing_frequency: "monthly",

    module: {
      ...data,
      calculated_premium: premium     // optional but useful for debugging
    },

    input_data: { ...data }
  });

  return [quotePackage];
};

