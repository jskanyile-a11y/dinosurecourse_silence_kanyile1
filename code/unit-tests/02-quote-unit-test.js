
describe('Quote Validation and Premium Calculation', function () {

 it('valid data should pass validation and calculate premium: 20 year old Tyrannosaurus Rex', async function () {
    const quoteData = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 90000*100,
      year_of_birth: new Date().getFullYear() - 20,
      dinosaur_species: "Tyrannosaurus_Rex",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(145800); 
    expect(quotePackage[0].module.dinosaur_species).to.equal("Tyrannosaurus_Rex");
  });

  it('valid data should pass validation and calculate premium: 20 year old Tyrannosaurus Rex', async function () {
    const quoteData = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 90000*100,
      year_of_birth: new Date().getFullYear() - 20,
      dinosaur_species: "Tyrannosaurus_Rex",
      health_checks_up_to_date: false
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(145800+25000); 
    expect(quotePackage[0].module.dinosaur_species).to.equal("Tyrannosaurus_Rex");
  });

  it('valid data should pass validation and calculate premium: 36 year old Velociraptor', async function () {
    const quoteData = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 5000000,
      year_of_birth: new Date().getFullYear() - 36,
      dinosaur_species: "Velociraptor",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(136800);
    expect(quotePackage[0].module.dinosaur_species).to.equal("Velociraptor");
  });

  it('valid data should pass validation and calculate premium: 16 year old Brachiosaurus', async function () {
    const quoteData = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 6500000,
      year_of_birth: new Date().getFullYear() - 16,
      dinosaur_species: "Brachiosaurus",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(137280);
    expect(quotePackage[0].module.dinosaur_species).to.equal("Brachiosaurus");
  });

  it('invalid data should fail validation and not create quote', async function () {
    const invalidQuoteData = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 100001*100,
      year_of_birth: 2006,
      dinosaur_species: "Stegosaurus",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(invalidQuoteData);
    expect(validationResult.error).to.not.equal(null);

    const invalidQuoteData1 = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 92000*100,
      year_of_birth: 1900,
      dinosaur_species: "Stegosaurus",
      health_checks_up_to_date: true
    };

    const validationResult1 = validateQuoteRequest(invalidQuoteData1);
    expect(validationResult1.error).to.not.equal(null);

    const invalidQuoteData2 = {
      policy_start_date: moment().add(61, 'days').format('YYYY-MM-DD'),
      cover_amount: 92000*100,
      year_of_birth: 2006,
      dinosaur_species: "Stegosaurus",
      health_checks_up_to_date: true
    };

    const validationResult2 = validateQuoteRequest(invalidQuoteData2);
    expect(validationResult2.error).to.not.equal(null);

    const invalidQuoteData3 = {
      policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
      cover_amount: 92000*100,
      year_of_birth: 2006,
      dinosaur_species: "Dragon",
      health_checks_up_to_date: true
    };

    const validationResult3 = validateQuoteRequest(invalidQuoteData3);
    expect(validationResult3.error).to.not.equal(null);
  });

});
