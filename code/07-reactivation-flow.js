// 07-reactivation-flow
/**
 * @param {*} policy object received as input
 * @returns reactivation options
 */
const getReactivationOptions = (policy) => {
  const settlementAmount = policy.balance < 0 ? -policy.balance : 0;
  return [
    new ReactivationOption({
      type: 'Reinstate',
      settlementAmount,
      description: 'For a policy to be reinstated, all arrear premiums will immediately be due.',
      minimumBalanceRequired: true,
    }),

    new ReactivationOption({
      type: 'Reactivate',
      settlementAmount,
      description: 'For a policy to be reactivated, we forgive your arrear premiums.',
      minimumBalanceRequired: false,
    })
  ];
}
