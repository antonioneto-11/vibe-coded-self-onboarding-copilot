export enum LoyaltyType {
  EXISTING = 'existing',
  REPEAT = 'repeat',
  CUSTOM = 'custom',
  RESERVATION = 'reservation',
}

export enum TierType {
  TIME = 'time',
  VOLUME = 'volume',
  LOYALTY = 'loyalty',
  FREE_SHARES = 'free_shares',
  TIME_LOYALTY = 'time_loyalty',
  VOLUME_LOYALTY = 'volume_loyalty',
  TIME_VOLUME = 'time_volume',
  FREE_SHARES_CODES = 'free_shares_codes',
}

export interface IncentiveTier {
  id: number;
  activeAt?: string;
  discardedAt?: string;
  discountPercentage?: number;
  bonusPercentage?: number;
  endAt?: string;
  freeShares?: number;
  fundedBy?: string;
  investorTiersCount?: number;
  loyaltyCriteria?: string;
  loyaltyType?: LoyaltyType;
  merchandiseList?: string[];
  minimumAmount?: number;
  name: string;
  tierType: TierType;
  createdAt: string;
  updatedAt: string;
  dealId: number;
  codePostfix?: string;
  maxUsage?: number;
  code?: string;
}

export interface IncentiveTiersResponse {
  items: IncentiveTier[];
}

export type IncentiveTierCheck = {
  freeShares?: number;
  success: boolean;
  message?: string;
};

export type GroupedTiers = {[key in TierType]?: IncentiveTier[]};
export type GroupedTierEntries = [TierType, IncentiveTier[]][];
