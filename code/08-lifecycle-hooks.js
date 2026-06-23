// 08-lifecycle-hooks
/**
 * Policies can only be reactivated if they have been lapse or cancelled.
 * @param {*} policy object received as input
 * @returns {Promise<object>} reactivation options
 */
const beforePolicyReactivated = async ({ policy, policyholder, reactivationOption }) => {
  // Check policy status is lapsed or cancelled
  const isPolicyLapsedOrCancelled = ['lapsed', 'cancelled'].includes(policy.status);
  if (!isPolicyLapsedOrCancelled) {
    throw new Error(
      `Policy with status ${policy.status} cannot be reactivated. Policy status must be one of ['lapsed', 'cancelled'].`,
    );
  }

  const actions = [
      {
        name: "update_policy",
        data: {
          module : {
              ...policy.module,
            reactivation_date: moment().format('DD/MM/YYYY'),
          },
        },
      },
    ];

  return actions;
};
