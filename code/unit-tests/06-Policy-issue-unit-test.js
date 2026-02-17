describe('Policy Creation Unit Tests', () => {
    it('should create a policy with all required data from quote and application', async () => {
        // Arrange
        const QuoteData = ValidQuoteData;

        const quoteResults = await getQuote(QuoteData);
        const quotePackage = quoteResults[0];

        const policyholder = applicationData();

        const application = await getApplication(
            validPayload,
            // @ts-ignore
            policyholder,
            // @ts-ignore
            quotePackage
        );

        // Act
        // @ts-ignore
        const policy = await getPolicy(application, undefined, undefined);

        // Assert - Root platform fields
        expect(policy).to.have.property('package_name', 'Dinosure Basic Cover'); // exact package name
        expect(policy).to.have.property('sum_assured', application.sum_assured);
        expect(policy).to.have.property('monthly_premium', application.monthly_premium);
        expect(policy).to.have.property('base_premium', application.base_premium);
        expect(policy).to.have.property('start_date', application.module.policy_start_date);
        expect(policy).to.have.property('end_date', null); // must be null
        expect(policy).to.have.property('module');
        expect(policy.module).to.have.property('calculated_premium', quotePackage.module.calculated_premium);
        expect(policy.module).to.have.property('dinosaur_colour', application.module.dinosaur_colour);
        expect(policy.module).to.have.property('dinosaur_name', application.module.dinosaur_name);
        expect(policy.module).to.have.property('dinosaur_reg_number', application.module.dinosaur_reg_number);
        expect(policy.module).to.have.property('dinosaur_species', application.module.dinosaur_species);
        expect(policy.module).to.have.property('health_checks_up_to_date', application.module.health_checks_up_to_date);
        expect(policy.module).to.have.property('policy_start_date', application.module.policy_start_date);
        expect(policy.module).to.have.property('year_of_birth', application.module.year_of_birth);


    });
});
