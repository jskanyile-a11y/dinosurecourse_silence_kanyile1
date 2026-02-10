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

  const policy_start = new Date(policy_start_date);
  const age = policy_start.getFullYear() - year_of_birth;

  const corePremium =
    cover_amount *
    (RATINGS.BASE_RATE * age * RATINGS.AGE_RATE);

  const factor = RATINGS.SPECIES_FACTOR[dinosaur_species] ?? 1;

  let premium = corePremium * factor;

  if (!health_checks_up_to_date) {
    premium += RATINGS.HEALTH_CHECK_PENALTY;
  }

  return Math.round(premium);
}
