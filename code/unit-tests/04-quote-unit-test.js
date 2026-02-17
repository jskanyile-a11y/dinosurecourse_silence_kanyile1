
describe('Quote Validation and Premium Calculation', function () {

 it('valid data should pass validation and calculate premium: 20 year old Tyrannosaurus Rex', async function () {
    const quoteData = {
      policy_start_date: "2026-03-01",
      cover_amount: 90000*100,
      year_of_birth: new Date().getFullYear() - 20,
      dinosaur_species: "Tyrannosaurus_Rex",
      health_checks_up_to_date: false
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(1458+25000); 
    expect(quotePackage[0].module.dinosaur_species).to.equal("Tyrannosaurus_Rex");
  });

  it('valid data should pass validation and calculate premium: 36 year old Velociraptor', async function () {
    const quoteData = {
      policy_start_date: "2026-03-01",
      cover_amount: 5000000,
      year_of_birth: new Date().getFullYear() - 36,
      dinosaur_species: "Velociraptor",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(1368);
    expect(quotePackage[0].module.dinosaur_species).to.equal("Velociraptor");
  });

  it('valid data should pass validation and calculate premium: 16 year old Brachiosaurus', async function () {
    const quoteData = {
      policy_start_date: "2026-03-01",
      cover_amount: 6500000,
      year_of_birth: new Date().getFullYear() - 16,
      dinosaur_species: "Brachiosaurus",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(quoteData);
    expect(validationResult.error).to.equal(null);

    const quotePackage = await getQuote(quoteData);
    expect(quotePackage).to.be.an('array');
    expect(quotePackage[0].suggested_premium).to.equal(1373
      
    );
    expect(quotePackage[0].module.dinosaur_species).to.equal("Brachiosaurus");
  });

  it('invalid data should fail validation and not create quote', async function () {
    const invalidQuoteData = {
      policy_start_date: "2030-01-01",
      cover_amount: 5000,
      year_of_birth: 1900,
      dinosaur_species: "Dragon",
      health_checks_up_to_date: true
    };

    const validationResult = validateQuoteRequest(invalidQuoteData);
    expect(validationResult.error).to.not.equal(null);
  });

});
