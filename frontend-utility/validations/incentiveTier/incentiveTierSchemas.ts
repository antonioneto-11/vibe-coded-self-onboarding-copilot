import {TierType} from 'Types/incentiveTier/incentiveTierTypes';
import {timeTierValidationSchema} from 'Utility/validations/incentiveTier/timeTierSchema';
import {loyaltyValidationSchema} from 'Utility/validations/incentiveTier/loyaltyTierSchema';
import {freeSharesValidationSchema} from 'Utility/validations/incentiveTier/freeSharesTierSchema';
import {consumableCodesValidationSchema} from 'Utility/validations/incentiveTier/freeSharesCodesTierSchema';
import {volumeTierValidationSchema} from 'Utility/validations/incentiveTier/volumeTierValidationSchema';

const tierTypeSchema = {
  [TierType.TIME]: timeTierValidationSchema,
  [TierType.LOYALTY]: loyaltyValidationSchema,
  [TierType.FREE_SHARES]: freeSharesValidationSchema,
  [TierType.VOLUME]: volumeTierValidationSchema,
  [TierType.TIME_LOYALTY]: timeTierValidationSchema,
  [TierType.TIME_VOLUME]: timeTierValidationSchema,
  [TierType.FREE_SHARES_CODES]: consumableCodesValidationSchema,
};

export const getValidationSchemaForTier = (tierType: TierType) => {
  return tierTypeSchema[tierType] || consumableCodesValidationSchema;
};
