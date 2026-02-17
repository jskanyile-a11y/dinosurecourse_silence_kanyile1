describe('Application Unit Tests', () => {
    describe('validateApplicationRequest',  () => {
        it('should pass with valid data', () => {
            const QuoteData = ValidQuoteData;
            const quoteResults = getQuote(QuoteData);
            const quotePackage = quoteResults[0];

            expect(validateApplicationRequest(validPayload,undefined,quotePackage).error).to.equal(null);
        });

        it('should fail with invalid data', () => {
            const QuoteData = ValidQuoteData;
            const quoteResults = getQuote(QuoteData);
            const quotePackage = quoteResults[0];
            validPayload.dinosaur_colour = "Pink"; // Invalid colour

            expect(validateApplicationRequest(validPayload,undefined,quotePackage).error).to.not.equal(null);
        });
    });
    
    it('should have all data from quote and application step', async function () {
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

        /* ---------------- TOP LEVEL (FROM QUOTE) ---------------- */

        expect(application.package_name).to.equal(quotePackage.package_name);
        expect(application.sum_assured).to.equal(quotePackage.sum_assured);
        expect(application.base_premium).to.equal(quotePackage.base_premium);

        // mapped field
        expect(application.monthly_premium).to.equal(
            quotePackage.suggested_premium
        );

        /* ---------------- INPUT DATA (FROM APPLICATION STEP) ---------------- */

        expect(application.input_data).to.deep.include(validPayload);

        /* ---------------- MODULE DATA (MERGED QUOTE + PAYLOAD) ---------------- */

        // Check quote module fields exist
        Object.keys(quotePackage.module || {}).forEach((key) => {
            expect(application.module).to.have.property(key);
            expect(application.module[key]).to.deep.equal(
                quotePackage.module[key]
            );
        });

        // Check payload fields merged into module
        Object.keys(validPayload || {}).forEach((key) => {
            expect(application.module).to.have.property(key);
            expect(application.module[key]).to.deep.equal(
                validPayload[key]
            );
        });
    });

});
