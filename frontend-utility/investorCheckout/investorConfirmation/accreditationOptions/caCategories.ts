/*
Returns the main and additional categories for the CA accreditation options.
*/

import type {AccreditationCategory} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
import type {EntityType} from 'Store/investorProfile/entityStore';
import {EntityTypes} from 'Store/investorProfile/profilesStore';
import type {CaAccreditedOptionValue} from 'Types/investorProfile/accreditedOptionTypes';

// Default CA accredited category depending on the entity type.
export const defaultCaAccreditedCategory = (
  entityType: EntityType
): CaAccreditedOptionValue | undefined => {
  const categories = new Map<EntityType, CaAccreditedOptionValue>([
    [EntityTypes.INDIVIDUAL, 'j'],
    [EntityTypes.JOINT, 'j'],
    [EntityTypes.CORPORATION, 't'],
    [EntityTypes.TRUST, 'w'],
  ]);

  return categories.get(entityType);
};

export const caIndividualOptions: AccreditationCategory[] = [
  {
    title: 'Value of assets over CAD $1M',
    value: 'j',
    description:
      'An individual who, either alone or with a spouse, owns financial assets having an aggregate realizable value that before taxes, but net liabilities, exceeds CAD $1M',
    isAcknowledgementCheck: true,
  },
  {
    title: 'Net income over CAD $200K or household over CAD $300K',
    value: 'NOT_APPLICABLE',
    description:
      'An individual whose net income before taxes exceeded CAD $200,000 in each of the two most recent calendar years or whose net income before taxes combined with that of a spouse exceeded CAD $300,000 in each of the two most recent calendar years and who, in either case, reasonably expects to exceed that net income level in the current calendar year',
    subcategories: [
      {
        title: 'Net income over CAD $200K',
        value: 'k_individual',
        description:
          'Net income before taxes was more than CAD $200,000 in each of the 2 most recent calendar years, and is expected to be more than CAD $200,000 in the current calendar year',
        isAcknowledgementCheck: true,
      },
      {
        title: 'Net income of household over CAD $300K (Spouse)',
        value: 'k_spouse',
        description:
          "Net income before taxes combined with your spouse's was more than CAD $300,000 in each of the 2 most recent calendar years, and their combined net income before taxes is expected to be more than CAD $300,000 in the current calendar year",
        isAcknowledgementCheck: true,
      },
    ],
  },
  {
    title: 'Net assets at least CAD $5M',
    value: 'l',
    description:
      'An individual who, either alone or with a spouse, has net assets of at least CAD $5M',
    isAdditional: true,
    isAcknowledgementCheck: true,
  },
  {
    title: 'Financial assets exceeds CAD $5M',
    value: 'j_1',
    description:
      'An individual who beneficially owns financial assets having an aggregate realizable value that, before taxes but net of any related liabilities, exceeds CAD $5M',
    isAdditional: true,
  },
  {
    title: 'Designated',
    value: 'v',
    description:
      'A Person that is recognized or designated by the securities regulatory authority or, except in Ontario and Québec, the regulator as (i) an accredited investor, or (ii) an exempt purchaser in Alberta or Ontario',
    isAdditional: true,
  },
  {
    title: 'Advisor or Dealer Representative',
    value: 'e',
    description:
      'An individual registered under the securities legislation of a jurisdiction of Canada as a representative of a Person who is an Advisor or Dealer',
    isAdditional: true,
  },
  {
    title: 'Managed Account',
    value: 'q',
    description:
      'A Person acting on behalf of a fully managed account managed by that Person, if that Person (i) is registered or authorized to carry on business as an adviser or the equivalent under the securities legislation of a jurisdiction of Canada or a foreign jurisdiction, and (ii) in Ontario, is purchasing a security that is not a security of an investment fund',
    isAdditional: true,
  },
  {
    title: 'Market Dealer Representative',
    value: 'e_1',
    description:
      'An individual formerly registered under the securities legislation of a jurisdiction of Canada, other than an individual formerly registered solely as a representative of a limited market dealer under one or both of the Securities Act (Ontario) or the Securities Act (Newfoundland and Labrador)',
    isAdditional: true,
  },
  {
    title: 'Advisor or Dealer',
    value: 'd',
    description:
      'A Person registered under the securities legislation of a jurisdiction of Canada as an adviser or dealer, other than a Person registered solely as a limited market dealer under one or both of the Securities Act (Ontario) or the Securities Act (Newfoundland and Labrador)',
    isAdditional: true,
  },
  {
    title: 'Ontario Authorized',
    value: 'x',
    description:
      'A Person in Ontario, such other persons or companies as may be prescribed by the regulations under the Securities Act (Ontario)',
    isAdditional: true,
  },
];

export const caTrustOptions: AccreditationCategory[] = [
  {
    title: 'Majority Accredited Trust',
    value: 'w',
    description:
      'A trust established by an accredited investor for the benefit of the accredited investor’s family members of which a majority of the trustees are accredited investors and all of the beneficiaries are the accredited investor’s spouse, a former spouse of the accredited investor or a parent, grandparent, brother, sister, child or grandchild of that accredited investor, of that accredited investor’s spouse or of that accredited investor’s former spouse',
  },
  {
    title: 'Trust Corporation',
    value: 'p',
    description:
      'A trust company or trust corporation registered or authorized to carry on business under the Trust and Loan Companies Act (Canada) or under comparable legislation in a jurisdiction of Canada or a foreign jurisdiction, acting on behalf of a fully managed account managed by the trust company or trust corporation, as the case may be',
  },
];

export const caCorporationOptions: AccreditationCategory[] = [
  {
    title: 'Accredited Persons',
    value: 't',
    description:
      'A Person in respect of which all of the owners of interests, direct, indirect or beneficial, except the voting securities required by law to be owned by directors, are Persons that are accredited investors',
  },
  {
    title: 'Net Assets of at least CAD $5M',
    value: 'm',
    description:
      'A Person, other than an individual or investment fund, that has net assets of at least CAD $5M as shown on its most recently prepared financial statements and that has not been created or used solely to purchase or hold securities as an accredited investor',
  },
  {
    title: 'Investment Fund Securities Distributed',
    value: 'n',
    description:
      'An investment fund that distributes or has distributed its securities only to (i) a Person that is or was an accredited investor at the time of the distribution, (ii) a Person that acquires or acquired securities in the circumstances referred to in sections 2.10 (Minimum amount investment) and 2.19 (Additional investment in investment funds) of NI 45-106, or (iii) a Person described in paragraph (i) or (ii) that acquires or acquired securities under section 2.18 (Investment fund reinvestment) of NI 45-106',
    isAdditional: true,
  },
  {
    title: 'Designated',
    value: 'v',
    description:
      'A Person that is recognized or designated by the securities regulatory authority or, except in Ontario and Québec, the regulator as (i) an accredited investor, or (ii) an exempt purchaser in Alberta or Ontario',
    isAdditional: true,
  },
  {
    title: 'Adviser or Dealer',
    value: 'd',
    description:
      'A Person registered under the securities legislation of a jurisdiction of Canada as an adviser or dealer, other than a Person registered solely as a limited market dealer under one or both of the Securities Act (Ontario) or the Securities Act (Newfoundland and Labrador)',
    isAdditional: true,
  },
  {
    title: 'Managed Account',
    value: 'q',
    description:
      'A Person acting on behalf of a fully managed account managed by that Person, if that Person (i) is registered or authorized to carry on business as an adviser or the equivalent under the securities legislation of a jurisdiction of Canada or a foreign jurisdiction, and (ii) in Ontario, is purchasing a security that is not a security of an investment fund',
    isAdditional: true,
  },
  {
    title: 'Investment Fund Receipt Issued',
    value: 'o',
    description:
      'An investment fund that distributes or has distributed securities under a prospectus in a jurisdiction of Canada for which the regulator or, in Québec, the securities regulatory authority, has issued a receipt',
    isAdditional: true,
  },
  {
    title: 'Registered Charity',
    value: 'r',
    description:
      'A registered charity under the Income Tax Act (Canada) that, in regard to the trade, has obtained advice from an eligibility adviser or an adviser registered under the securities legislation of the jurisdiction of the registered charity to give advice on the securities being traded',
    isAdditional: true,
  },
  {
    title: 'Ontario Authorized',
    value: 'x',
    description:
      'A person in Ontario, such other persons or companies as may be prescribed by the regulations under the Securities Act (Ontario)',
    isAdditional: true,
  },
  {
    title: 'Investment Fund Advised',
    value: 'u',
    description:
      'An investment fund that is advised by a Person registered as an adviser or a Person that is exempt from registration as an adviser',
    isAdditional: true,
  },
  {
    title: 'Bank',
    value: 'a',
    description: 'A Canadian financial institution, or a Schedule III bank',
    isAdditional: true,
  },
  {
    title: 'Business Development Bank of Canada',
    value: 'b',
    description:
      'The Business Development Bank of Canada incorporated under the Business Development Bank of Canada Act (Canada)',
    isAdditional: true,
  },
  {
    title: 'Subsidiaries',
    value: 'c',
    description:
      'A subsidiary of any Person referred to in paragraphs (a) or (b), if the Person owns all of the voting securities of the subsidiary, except the voting securities required by law to be owned by directors of that subsidiary',
    isAdditional: true,
  },
  {
    title: 'Foreign Entity',
    value: 's',
    description:
      'An entity organized in a foreign jurisdiction that is analogous to any of the entities referred to in paragraphs (a) to (d) or paragraph (i) in form and function',
    isAdditional: true,
  },
  {
    title: 'Canadian Government',
    value: 'f',
    description:
      'The Government of Canada or a jurisdiction of Canada, or any crown corporation, agency or wholly owned entity of the Government of Canada or a jurisdiction of Canada',
    isAdditional: true,
  },
  {
    title: 'Canadian Boards',
    value: 'g',
    description:
      'A municipality, public board or commission in Canada and a metropolitan community, school board, the Comité de gestion de la taxe scolaire de l’île de Montréal or an intermunicipal management board in Québec',
    isAdditional: true,
  },
  {
    title: 'Foreign Government',
    value: 'h',
    description:
      'Any national, federal, state, provincial, territorial or municipal government of or in any foreign jurisdiction, or any agency of that government',
    isAdditional: true,
  },
  {
    title: 'Regulated Pension Fund',
    value: 'i',
    description:
      'A pension fund that is regulated by either the Office of the Superintendent of Financial Institutions (Canada) or a pension commission or similar regulatory authority of a jurisdiction of Canada',
    isAdditional: true,
  },
];

export const caIndividualIncomeOptionsWithoutSubcategories: AccreditationCategory[] =
  [
    {
      title: 'Net worth',
      value: 'j',
      description:
        'Assets totalling over $1 million, excluding primary residence (individually or with spouse or partner)',
      isAcknowledgementCheck: true,
    },
    {
      title: 'Individual annual income over CAD200,000',
      value: 'k_individual',
      description:
        'Income before taxes over CAD200,000 (individually) for both of the past two years, and reasonably expects the same for the current year',
      isAcknowledgementCheck: true,
    },
    {
      title: 'Annual income over CAD300,000 with spouse or partner',
      value: 'k_spouse',
      description:
        'Income before taxes over CAD300,000 (with spouse or partner)for both of the past two years, and reasonably expects the same for the current year',
      isAcknowledgementCheck: true,
    },
  ];
