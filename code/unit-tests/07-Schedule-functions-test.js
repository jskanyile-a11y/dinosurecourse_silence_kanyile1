describe('applyAnnualIncrease', () => {

  const RealDate = Date;

  const mockToday = (date) => {
    const fixedDate = new RealDate(date);

    global.Date = class extends RealDate {
      constructor(...args) {
        if (args.length) {
          return new RealDate(...args);
        }

        return fixedDate;
      }

      static now() {
        return fixedDate.getTime();
      }
    };
  };

  afterEach(() => {
    global.Date = RealDate;
  });

  it('should not increase cover if policy is younger than one year', () => {
    mockToday(
      moment().startOf('year').format('YYYY-MM-DD')
    );

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,
        policy_start_date: moment()
          .subtract(6, 'months')
          .toISOString(),
      },
    };

    const result = applyAnnualIncrease({
      //@ts-ignore
      policy,
      //@ts-ignore
      policyholder: undefined,
    });

    expect(result).to.deep.equal([]);
  });

  it('should increase cover if policy is older than one year', () => {
    mockToday(
      moment().startOf('year').format('YYYY-MM-DD')
    );

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,
        policy_start_date: moment()
          .subtract(15, 'months')
          .toISOString(),
      },
    };

    const result = applyAnnualIncrease({
      //@ts-ignore
      policy,
      //@ts-ignore
      policyholder: undefined,
    });

    expect(result.length).to.equal(1);
    expect(result[0].name).to.equal('update_policy');
    expect(result[0].data.sum_assured).to.equal(2000000);

    expect(
      result[0].data.module.last_annual_increase_year
    ).to.equal(moment().year());

    expect(
      result[0].data.module.last_annual_increase_date
    ).to.equal(moment().format('YYYY-MM-DD'));
  });

  it('should allow a catch-up run after 1 January', () => {
    mockToday(
      moment()
        .startOf('year')
        .add(1, 'day')
        .format('YYYY-MM-DD')
    );
    console.log('today', moment().format('YYYY-MM-DD'));

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,

        policy_start_date: moment()
          .subtract(2, 'years')
          .toISOString(),

        last_annual_increase_year:
          moment().year() - 1,
      },
    };

    const result = applyAnnualIncrease({
      //@ts-ignore
      policy,
      //@ts-ignore
      policyholder: undefined,
    });

    expect(result.length).to.equal(1);
    expect(result[0].data.sum_assured).to.equal(2000000);

    expect(
      result[0].data.module.last_annual_increase_year
    ).to.equal(moment().year());

    expect(
      result[0].data.module.last_annual_increase_date
    ).to.equal(moment().format('YYYY-MM-DD'));

    console.log('last_annual_increase_date', moment().format('YYYY-MM-DD'));
  });

  it('should not increase cover twice in the same year', () => {
    mockToday(
      moment()
        .startOf('year')
        .add(1, 'day')
        .format('YYYY-MM-DD')
    );

    const policy = {
      ...examplePolicy,
      sum_assured: 2000000,
      module: {
        ...examplePolicy.module,

        policy_start_date: moment()
          .subtract(2, 'years')
          .toISOString(),

        last_annual_increase_year:
          moment().year(),
      },
    };

    const result = applyAnnualIncrease({
      //@ts-ignore
      policy,
      //@ts-ignore
      policyholder: undefined,
    });

    expect(result).to.deep.equal([]);
  });

});
