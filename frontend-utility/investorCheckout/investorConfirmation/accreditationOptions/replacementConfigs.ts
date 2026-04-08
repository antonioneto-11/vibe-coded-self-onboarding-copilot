import {EntityTypes} from 'Store/investorProfile/profilesStore';
import {Countries} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
import {
  usCorporationNetAssetsOptionsWithoutSubcategories,
  usIndividualCombineIncomeAndNetAssetsOptions,
} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/usCategories';
import {caIndividualIncomeOptionsWithoutSubcategories} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/caCategories';

const allEntityTypesExcept = (entityTypes: EntityTypes[]): EntityTypes[] => {
  return Object.values(EntityTypes).filter(
    entityType => !entityTypes.includes(entityType)
  );
};

export const withoutSubcategories = [
  {
    country: Countries.US,
    entityTypes: [EntityTypes.CORPORATION],
    categoryToReplace: 'NOT_APPLICABLE',
    replaceBy: usCorporationNetAssetsOptionsWithoutSubcategories,
  },
  {
    country: Countries.CA,
    entityTypes: allEntityTypesExcept([
      EntityTypes.CORPORATION,
      EntityTypes.TRUST,
    ]),
    categoryToReplace: 'j',
    replaceBy: caIndividualIncomeOptionsWithoutSubcategories,
  },
  {
    country: Countries.CA,
    entityTypes: allEntityTypesExcept([
      EntityTypes.CORPORATION,
      EntityTypes.TRUST,
    ]),
    categoryToReplace: 'NOT_APPLICABLE',
    replaceBy: [],
  },
];

export const combineIncomeAndNetAssets = [
  {
    country: Countries.US,
    entityTypes: allEntityTypesExcept([
      EntityTypes.CORPORATION,
      EntityTypes.TRUST,
    ]),
    categoryToReplace: 'assets_individual',
    replaceBy: usIndividualCombineIncomeAndNetAssetsOptions,
  },
  {
    country: Countries.US,
    entityTypes: allEntityTypesExcept([
      EntityTypes.CORPORATION,
      EntityTypes.TRUST,
    ]),
    categoryToReplace: 'income_individual',
    replaceBy: [],
  },
];
