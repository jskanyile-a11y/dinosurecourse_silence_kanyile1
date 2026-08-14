describe('validateAlterationPackageRequest', () => {
    it('should pass with valid data', async() => {
        //arrange
    const QuoteData = ValidQuoteData();
    const quoteResults = await getQuote(QuoteData);
    // @ts-ignore
    const quotePackage = quoteResults[0];
    const application = await getApplication(
        validPayload(),
        // @ts-ignore
        applicationData(),
        // @ts-ignore
        quotePackage
    );
    const alt_key = "update_cover_amount";

    // Act
    // @ts-ignore
    const policy = await getPolicy(application,undefined,undefined);
        expect(validateAlterationPackageRequest({
            alteration_hook_key: alt_key,
            data: ValidalterationData(),
            // @ts-ignore
            policy,
            // @ts-ignore
            policyholder: undefined,
        }).error).to.equal(null);
    });

    it('should fail with invalid data', async () => {
        const QuoteData = ValidQuoteData();
        const quoteResults = await getQuote(QuoteData);
        // @ts-ignore
        const quotePackage = quoteResults[0];
        const application = await getApplication(
            validPayload(),
            // @ts-ignore
            applicationData(),
            // @ts-ignore
            quotePackage
        );
        const alt_key = "update_cover_amount";

        // Act
        // @ts-ignore
        const policy = await getPolicy(application,undefined,undefined);
        const Alt_Data = ValidalterationData();
        Alt_Data.cover_amount = 100*100;
        expect(validateAlterationPackageRequest({
            alteration_hook_key: alt_key,
            data: Alt_Data,
            // @ts-ignore
            policy,
            // @ts-ignore
            policyholder: undefined,
        }).error).to.not.equal(null);
    });

    it('should pass with valid data and calculate premium: 20-year-old Tyrannosaurus Rex with R90,000.00, cover changed to R75,000.00', async() => {
        //arrange
        const ValidQuoteData1 = {
        policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
        cover_amount: 90000*100,
        year_of_birth: new Date().getFullYear() - 20,
        dinosaur_species: "Tyrannosaurus_Rex",
        health_checks_up_to_date: true  
        };
        const QuoteData = ValidQuoteData1;
        const quoteResults = await getQuote(QuoteData);
        // @ts-ignore
        const quotePackage = quoteResults[0];
        const application = await getApplication(
            validPayload,
            // @ts-ignore
            applicationData(),
            // @ts-ignore
            quotePackage
        );
        const alt_key = "update_cover_amount";

        // Act
        // @ts-ignore
        const policy = await getPolicy(application,undefined,undefined);
        const Alt_Data = ValidalterationData();
        Alt_Data.cover_amount = 75000*100;
        expect(validateAlterationPackageRequest({
            alteration_hook_key: alt_key,
            data: Alt_Data,
            // @ts-ignore
            policy,
            // @ts-ignore
                policyholder: undefined,
        }).error).to.equal(null);
        const alterationPackage = getAlteration({
            alteration_hook_key: alt_key,
            data: Alt_Data,
            // @ts-ignore
            policy,
            // @ts-ignore
            policyholder: undefined,
        });
        expect(alterationPackage.monthly_premium).to.equal(121500);
        expect(alterationPackage.sum_assured).to.equal(75000*100);
    });

    it('should pass with valid data and calculate premium: 36-year-old Velociraptor with R50,000.00 ,cover changed to R75,000.00', async() => {
        //arrange
        const ValidQuoteData2 = {
            policy_start_date: moment().add(1, 'days').format('YYYY-MM-DD'),
            cover_amount: 50000*100,
            year_of_birth: new Date().getFullYear() - 36,
            dinosaur_species: "Velociraptor",
            health_checks_up_to_date: true  
        };
        const QuoteData = ValidQuoteData2;
        const quoteResults = await getQuote(QuoteData);
        // @ts-ignore
        const quotePackage = quoteResults[0];
        const application = await getApplication(
            validPayload(),
            // @ts-ignore
            applicationData(),
            // @ts-ignore
            quotePackage
        );
        const alt_key = "update_cover_amount";

        // Act
        // @ts-ignore
        const policy = await getPolicy(application,undefined,undefined);

        const Alt_Data= ValidalterationData();
        Alt_Data.cover_amount = 75000*100;
        expect(validateAlterationPackageRequest({
            alteration_hook_key: alt_key,
            data: Alt_Data,
            // @ts-ignore
            policy,
            // @ts-ignore
            policyholder: undefined,
        }).error).to.equal(null);
        const alterationPackage = getAlteration({
            alteration_hook_key: alt_key,
            data: Alt_Data,
            // @ts-ignore
            policy,
            // @ts-ignore
            policyholder: undefined,
        });
        expect(alterationPackage.monthly_premium).to.equal(205200);
        expect(alterationPackage.sum_assured).to.equal(75000*100);
    });
});


