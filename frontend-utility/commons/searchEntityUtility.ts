/**
 * Defines types and utility functions related to search entity types.
 * It includes the definition of a SearchEntityType object and an enum SearchEntityTypeCodes,
 * along with a function to determine the type of a search entity.
 */

import type {SearchEntity} from 'Types/searchEntity/searchEntitiesType';

export type SearchEntityType = {
  isIndividual: boolean;
  isJoint: boolean;
  isSigningOfficer: boolean;
  isTrust: boolean;
  isCorporation: boolean;
  isBeneficialOwner: boolean;
  isTrustee: boolean;
  isBeneficiary: boolean;
};

export enum SearchEntityTypeCodes {
  INDIVIDUAL = 'individual',
  JOINT = 'joint_holder',
  SIGNING_OFFICER = 'signing_officer',
  TRUST = 'trust',
  CORPORATION = 'non_trust',
  BENEFICIAL_OWNER = 'beneficial_owner',
  TRUSTEE = 'trustee',
  BENEFICIARY = 'beneficiary',
}

const isSearchEntityType = (
  searchEntity: SearchEntity,
  code: SearchEntityTypeCodes
): boolean => searchEntity?.type === code;

export const searchEntityType = (
  searchEntity: SearchEntity
): SearchEntityType => {
  return {
    isSigningOfficer: isSearchEntityType(
      searchEntity,
      SearchEntityTypeCodes.SIGNING_OFFICER
    ),
    isIndividual: isSearchEntityType(
      searchEntity,
      SearchEntityTypeCodes.INDIVIDUAL
    ),
    isJoint: isSearchEntityType(searchEntity, SearchEntityTypeCodes.JOINT),
    isTrust: isSearchEntityType(searchEntity, SearchEntityTypeCodes.TRUST),
    isCorporation: isSearchEntityType(
      searchEntity,
      SearchEntityTypeCodes.CORPORATION
    ),
    isBeneficialOwner: isSearchEntityType(
      searchEntity,
      SearchEntityTypeCodes.BENEFICIAL_OWNER
    ),
    isTrustee: isSearchEntityType(searchEntity, SearchEntityTypeCodes.TRUSTEE),
    isBeneficiary: isSearchEntityType(
      searchEntity,
      SearchEntityTypeCodes.BENEFICIARY
    ),
  };
};

export const placeholdersBySearchEntityType = {
  NON_TRUST: {
    firstName: 'Corporation Name *',
    lastName: '',
  },
  INDIVIDUAL: {
    firstName: 'Legal first name *',
    lastName: 'Legal last name *',
  },
};
