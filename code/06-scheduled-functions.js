// 06-scheduled-functions
/**
 * Executed on the schedule defined in `.root-config.json`.
 * @param {object} params
 * @param {PlatformPolicy} params.policy The policy for which the scheduled function is running.
 * @param {PlatformPolicyholder} params.policyholder The policyholder linked to the policy
 * @return {ProductModuleAction[] | void} The actions to be queued by the platform.
 */
const applyAnnualIncrease = ({ policy, policyholder }) => {
  const startDate = moment(policy.module.policy_start_date, 'DD-MM-YYYY');
  const today = moment();

  const isFirstJanuary = today.format('DD-MM') === '01-01';
  const isOlderThanOneYear = today.diff(startDate, 'years') >= 1;

  if (!isFirstJanuary || !isOlderThanOneYear) {
    return [];
  }

  const newCoverAmount = policy.sum_assured + 10000 * 100;

  const newData = {
    cover_amount: newCoverAmount,
    year_of_birth: policy.module.year_of_birth,
    dinosaur_species: policy.module.dinosaur_species,
    health_checks_up_to_date: policy.module.health_checks_up_to_date,
    policy_start_date: policy.module.policy_start_date,
  };

  const newPremium = calculatePremium(newData);

  return [
    {
      name: 'update_policy',
      data: {
        sum_assured: newCoverAmount,
        base_premium: newPremium,
        monthly_premium: newPremium,
        module: {
          ...policy.module,
          cover_amount: newCoverAmount,
          calculated_premium: newPremium,
          last_annual_increase_date: today.format('DD-MM-YYYY')
        }
      }
    }
  ];
};
