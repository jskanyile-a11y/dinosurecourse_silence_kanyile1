// 00-helper-functions

// add helper functions here

function calculatePremium(input) {
  const {
    cover_amount,
    year_of_birth,
    dinosaur_species,
    health_checks_up_to_date,
    policy_start_date
  } = input;

  const age = moment(policy_start_date).diff(moment(`${year_of_birth}-01-01`), 'years');
  const factor = RATINGS.SPECIES_FACTOR[dinosaur_species] ?? 1;
  const corePremium = cover_amount * age * RATINGS.AGE_RATE*factor + (health_checks_up_to_date ? 0 : RATINGS.HEALTH_CHECK_PENALTY);
  
  return Math.round(corePremium);
}
