/*
Returns the main and additional categories for the US accreditation options.
*/

import type {AccreditationCategory} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
import type {EntityType} from 'Store/investorProfile/entityStore';
import {EntityTypes} from 'Store/investorProfile/profilesStore';

export const defaultUsAccreditedCategory = (
  entityType: EntityType
): string | undefined => {
  const categories = new Map<EntityType, string>([
    [EntityTypes.INDIVIDUAL, 'assets_individual'],
    [EntityTypes.JOINT, 'assets_individual'],
    [EntityTypes.CORPORATION, 'entity_owned_by_accredited_investors'],
    [EntityTypes.TRUST, 'assets_trust'],
  ]);

  return categories.get(entityType);
};

export const usIndividualOptions: AccreditationCategory[] = [
  {
    title: 'Value of assets',
    value: 'assets_individual',
    description:
      'Net worth over $1 million, excluding primary residence (individually or with spouse or partner)',
  },
  {
    title: 'Annual income',
    value: 'income_individual',
    description:
      'Income over $200,000 (individually) or $300,000 (with spouse or partner) in each of the prior two years, and reasonably expects the same for the current year',
  },
  {
    title: 'Designated accredited investor',
    value: 'designated_accredited_investor',
    description:
      'Investment professionals in good standing holding the general securities representative license (Series 7), the investment adviser representative license (Series 65), or the private securities offerings representative license (Series 82)',
    isAdditional: true,
  },
  {
    title: 'Company leadership',
    value: 'director',
    description:
      'Directors, executive officers, or general partners (GP) of the company selling the securities (or of a GP of that company)',
    isAdditional: true,
  },
  {
    title: '“Knowledgeable employee”',
    value: 'knowledgable_employee',
    description:
      'For investments in a private fund, “knowledgeable employees” of the fund',
    isAdditional: true,
  },
  {
    title: 'Registered investment adviser',
    value: 'investment_advisor_registered',
    description: 'SEC- or state-registered investment adviser',
    isAdditional: true,
  },
  {
    title: 'Relying adviser',
    value: 'investment_advisor_relying',
    description: 'An investment adviser that relies on a filing adviser',
    isAdditional: true,
  },
  {
    title: 'Broker or dealer',
    value: 'broker_or_dealer',
    description: 'A registered broker or dealer',
    isAdditional: true,
  },
];

export const usTrustOptions: AccreditationCategory[] = [
  {
    title: 'Trust',
    value: 'assets_trust',
    description:
      'A trust, with total assets in excess of USD $5M, not formed for the specific purpose of investing in this offering, whose purchase is directed by a sophisticated person as described in rule 506(b)(2)(ii) of the 1933 Act',
  },
  {
    title: 'Accredited Investor Owners',
    value: 'entity_owned_by_accredited_investors',
    description:
      'Any entity in which all of the equity owners meet the requirements of at least one of the accredited investor categories',
  },
  {
    isAdditional: true,
    title: 'Broker or Dealer',
    value: 'broker_or_dealer',
    description:
      'A registered broker or dealer pursuant to Section 15 of the Securities Exchange Act of 1934',
  },
];

export const usCorporationOptions: AccreditationCategory[] = [
  {
    title: 'Accredited Investor Ownership',
    value: 'entity_owned_by_accredited_investors',
    description:
      'All equity owners of the entity meet the requirements of accredited investor',
  },
  {
    title: 'Organization under Section 501(c)(3)',
    value: 'assets_501_c_3',
    description:
      'An organization not formed for the specific purpose of acquiring the securities offered, with total assets in excess of USD $5M',
  },
  {
    title: 'Net Assets',
    value: 'NOT_APPLICABLE', // We only fill it to avoid it getting selected as default. In general, it must not be able to be selected.
    description: 'Entity has more than USD $5M in net assets',
    isAdditional: true,
    subcategories: [
      {
        title: 'Corporation',
        value: 'assets_corporation',
        description:
          'A corporation, Massachusetts or similar business trust, limited liability company or partnership, not formed for the specific purpose of acquiring the securities, with total assets of more than USD $5M',
      },
      {
        title: 'State Plan',
        value: 'assets_state_plan',
        description:
          'A plan, established and maintained by a state, a political subdivision of a state, or any agency or instrumentality of a state or its political subdivisions, for the benefit of its employees, with total assets of more than USD $5M',
      },
      {
        title: 'Employee Benefit Plan',
        value: 'assets_benefit_plan',
        description:
          'An employee benefit plan within the meaning of the United States Employee Retirement Income Security Act of 1974 in which the investment decision is made by a plan fiduciary (i.e., bank, savings and loan association, insurance company or registered investment adviser), or an employee benefit plan with total assets in excess of USD $5M or, if a self-directed plan, with investment decisions made solely by persons who are accredited investors',
      },
      {
        title: 'Other Entity Type',
        value: 'assets_other',
        description:
          'An entity, of a type not listed here, not formed for the specific purpose of acquiring the securities offered, owning investments in excess of USD $5M',
      },
      {
        title: '“Family Office”',
        value: 'assets_family_office',
        description:
          'A “family office,” (i) With assets under management in excess of USD $5M, (ii) not formed for the specific purpose of acquiring the securities offered, and (iii) Whose prospective investment is directed by someone with knowledge and experience in financial and business matters',
      },
    ],
  },
  {
    title: 'Broker or Dealer',
    value: 'broker_or_dealer',
    description:
      'A registered broker or dealer pursuant to Section 15 of the Securities Exchange Act of 1934',
    isAdditional: true,
  },
  {
    title: 'Insurance',
    value: 'insurance_company',
    description:
      'An insurance company as defined in Section 2(13) of the 1933 Act',
    isAdditional: true,
  },
  {
    title: 'Investment',
    value: 'investment_company',
    description:
      'An investment company registered under the United States Investment Company Act of 1940',
    isAdditional: true,
  },
  {
    title: 'Business Development',
    value: 'business_development_company',
    description:
      'A business development company as defined in Section 2(a)(48) of the United States Investment Company Act of 1940',
    isAdditional: true,
  },
  {
    title: 'Small Business Investment',
    value: 'small_business',
    description:
      'A small business investment company licensed by the U.S. Small Business Administration under Section 301 (c) or (d) of the Small Business Investment Act of 1958',
    isAdditional: true,
  },
  {
    title: 'Bank',
    value: 'bank_3_a_2',
    description:
      'A bank or a savings and loan association or other institution, whether acting in its individual or fiduciary capacity',
    isAdditional: true,
  },
  {
    title: 'Private Business Development Company',
    value: 'private_business_development_company',
    description:
      'A private business development company as defined in Section 202(a)(22) of the United States Investment Advisers Act of 1940',
    isAdditional: true,
  },
  {
    title: 'Rural Business Development Company',
    value: 'rural_business_investment_company',
    description:
      'A rural business investment company as defined in Section 384A of the Consolidated Farm and Rural Development Act',
    isAdditional: true,
  },
  {
    title: '“Family Client”',
    value: 'family_client',
    description:
      'A “family client” of a family office whose prospective investment in the issuer is directed by such family office',
    isAdditional: true,
  },
];

export const usCorporationNetAssetsOptionsWithoutSubcategories: AccreditationCategory[] =
  [
    {
      title: 'Corporation or business with over USD $5M',
      value: 'assets_corporation',
      description:
        'Assets totalling over $5 million, as a Corporation, Trust, LLC or partnership',
      isAdditional: true,
    },
    {
      title: 'State plan with over USD $5M',
      value: 'assets_state_plan',
      description:
        'A plan, established and maintained by a state, a political subdivision of a state, or any agency or instrumentality of a state or its political subdivisions, for the benefit of its employees, with total assets of more than USD $5 million',
      isAdditional: true,
    },
    {
      title: 'Employee benefit plan with over USD $5M',
      value: 'assets_benefit_plan',
      description:
        'An employee benefit plan within the meaning of ERISA where the investment decision is made by a plan fiduciary, or a plan (including self-directed) with total assets in excess of USD $5 million',
      isAdditional: true,
    },
    {
      title: 'Other entity type with over USD $5M',
      value: 'assets_other',
      description:
        'An entity, of a type not listed here, not formed for the specific purpose of acquiring the securities offered, owning investments in excess of USD $5 million',
      isAdditional: true,
    },
    {
      title: '“Family Office” with over USD $5M',
      value: 'assets_family_office',
      description:
        '"family office," (i) With assets under management in excess of USD $5 million, (ii) not formed for the specific purpose of acquiring the securities offered, and (iii) Whose prospective investment is directed by someone with knowledge and experience in financial and business matters',
      isAdditional: true,
    },
  ];

export const usIndividualCombineIncomeAndNetAssetsOptions: AccreditationCategory[] =
  [
    {
      title: 'Net Worth $1M+ or Income $200K+',
      value: 'income_assets_combined_individual',
      description:
        'Net worth over USD $1 million (excluding primary residence) or income over USD $200,000 individually (USD $300,000 with spouse) in the last two years',
    },
  ];
