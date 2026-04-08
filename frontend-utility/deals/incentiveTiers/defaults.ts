import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';

export const defaultTier = (): IncentiveTier => ({
  id: null,
  name: '',
  dealId: null,
  tierType: null,
  loyaltyType: null,
  loyaltyCriteria: '',
  minimumAmount: null,
  freeShares: null,
  merchandiseList: [],
  codePostfix: null,
  maxUsage: 1,
  discountPercentage: null,
  activeAt: null,
  endAt: null,
  fundedBy: null,
  createdAt: null,
  updatedAt: null,
});
