describe('applyAnnualIncrease', () => {
  const RealDate = Date;
  const realMomentNow = moment.now;

  const mockToday = (dateString) => {
    const fixedDate = new RealDate(dateString + 'T12:00:00');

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

      static parse(date) {
        return RealDate.parse(date);
      }

      static UTC(...args) {
        return RealDate.UTC(...args);
      }
    };

    moment.now = () => fixedDate.getTime();
  };

  afterEach(() => {
    global.Date = RealDate;
    moment.now = realMomentNow;
  });

  it('should not increase cover if policy is younger than one year on 1 January', () => {
    mockToday('2026-01-01');

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,
        policy_start_date: '01-07-2025',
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

  it('should increase cover if policy is older than one year on 1 January', () => {
    mockToday('2026-01-01');

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,
        policy_start_date: '01-05-2024',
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
    expect(result[0].data.module.cover_amount).to.equal(2000000);
  });

  it('should not increase cover if policy is older than one year but today is not 1 January', () => {
    mockToday('2026-01-02');

    const policy = {
      ...examplePolicy,
      sum_assured: 1000000,
      module: {
        ...examplePolicy.module,
        policy_start_date: '01-01-2023',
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
