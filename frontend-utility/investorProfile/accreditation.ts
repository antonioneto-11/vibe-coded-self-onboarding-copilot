export type Accreditation = {
  label?: string;
  value?: string;
  description?: string;
};

export const exemptions: Accreditation[] = [
  {
    label: 'Annual income',
    value: 'income_individual',
    description:
      'Your annual income is at least $200,000 USD, or at least $300,000 USD when combined with your partner',
  },
  {
    label: 'Value of assets',
    value: 'assets_individual',
    description:
      'The total value of your assets is at least $1,000,000 USD without including your primary residence',
  },
  {
    label: 'Continue without accreditation',
    value: 'not_accredited',
    description:
      'Your purchase will be limited to whichever is greater: either 10% of your income, or 10% of your total assets',
  },
];

export const additionalExemptions: Accreditation[] = [
  {
    label: 'Company leadership',
    value: 'director',
    description:
      'You’re a director, executive officer, or general partner (GP) of the company selling the securities (or of a GP of that company)',
  },
  {
    label: '“Knowledgeable employee”',
    value: 'knowledgable_employee',
    description:
      'You’re a “knowledgeable employee” of the fund. See rule 3c-5(a)(4) of the Investment Company Act',
  },
  {
    label: 'Investment professional',
    value: 'investment_advisor_registered',
    description:
      'You hold, in good standing, the general securities representative license (Series 7), the investment adviser representative license (Series 65), or the private securities offerings representative license (Series 82)',
  },
  {
    label: 'Relying adviser',
    value: 'investment_advisor_relying',
    description: 'You’re an investment adviser that relies on a filing adviser',
  },
  {
    label: 'Broker or dealer',
    value: 'broker_or_dealer',
    description: 'You buy and sell securities for yourself or others',
  },
  {
    label: 'Designated accredited investor',
    value: 'designated_accredited_investor',
    description:
      'You hold one or more professional certifications, designations, or credentials from an accredited educational institution that is designated by the SEC',
  },
];
