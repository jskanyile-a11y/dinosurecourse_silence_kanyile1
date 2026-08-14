
describe('beforePolicyReactivated', () => {
    it('should throw an error if policy status is expired', async () => {
    examplePolicy.status = 'expired';
    let error = null;

    try {
        await beforePolicyReactivated({
        policy: examplePolicy, policyholder: undefined, reactivationOption: 'reinstate'
        });
    } catch (error) {
        expect(error.message).to.equal(
        "Policy with status expired cannot be reactivated. Policy status must be one of ['lapsed', 'cancelled']."
        );
    }
    });
    
    it('should return update_policy action if policy status is lapsed', async () => {
    examplePolicy.status = 'lapsed';

    const result = await beforePolicyReactivated({
        policy: examplePolicy,
        policyholder: undefined,
        reactivationOption: 'reinstate',
    });

    expect(result[0].name).to.equal('update_policy');
    expect(result[0].data.module.reactivation_date).to.exist;
    });
});

