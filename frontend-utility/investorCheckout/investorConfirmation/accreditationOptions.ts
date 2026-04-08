import type {DealType} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {EntityType} from 'Store/investorProfile/entityStore';
import {EntityTypes} from 'Store/investorProfile/profilesStore';
import {writable} from 'svelte/store';
import {
  caCorporationOptions,
  caIndividualOptions,
  caTrustOptions,
} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/caCategories';
import {
  usCorporationOptions,
  usIndividualOptions,
  usTrustOptions,
} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/usCategories';

export type AccreditationCategory = {
  title: string;
  description: string;
  value: string;
  isAdditional?: boolean;
  subcategories?: AccreditationCategory[];
  isAcknowledgementCheck?: boolean;
};

export type AccreditationType = {
  label: string;
  value: AccreditationTypeValue;
  tooltipTemplate?: string;
};

export enum AccreditationTypeValue {
  ACCREDITED = 'accredited',
  NOT_ACCREDITED = 'not_accredited',
}

export type Categories = {
  main: AccreditationCategory[];
  additional: AccreditationCategory[];
  all: AccreditationCategory[];
};

export enum AccreditedName {
  US_ACCREDITED_CATEGORY = 'usAccreditedCategory',
  CA_ACCREDITED_CATEGORY = 'caAccreditedCategory',
}

export enum Countries {
  US = 'US',
  CA = 'CA',
}

export type AccreditationCategoryReplacement = {
  country: Countries;
  entityTypes: EntityType[];
  categoryToReplace: string;
  replaceBy: AccreditationCategory[];
};

/**
 * Options must not have the same values, otherwise it won't work properly.
 */

export const accreditationTypes = (dealType: DealType): AccreditationType[] => {
  const [accredited, nonAccredited] = [
    {
      label: 'Investor meets the definition of “accredited investor”',
      value: AccreditationTypeValue.ACCREDITED,
      tooltipTemplate:
        '<div>Accredited investor: Accredited investors are considered financially sophisticated and able to sustain the risk of loss. Most individuals who qualify as accredited investors do so based on wealth and income thresholds. <a href="https://www.sec.gov/education/capitalraising/building-blocks/accredited-investor" target="_blank">Learn more here.</a></div>',
    },
    {
      label:
        'Investor does not meet the definition of “accredited Investor” <strong>or</strong> is not sure',
      value: AccreditationTypeValue.NOT_ACCREDITED,
    },
  ];

  if (dealType.isRegD506c) {
    accredited.label =
      'Investor meets the definition of “accredited investor” and agrees to upload supporting documents as prompted';
  }

  return [accredited, nonAccredited];
};

const replaceCategories = (
  categories: AccreditationCategory[],
  replacements: AccreditationCategoryReplacement[]
): AccreditationCategory[] => {
  const replacementMap = new Map<string, AccreditationCategory[]>();

  for (const replacement of replacements) {
    replacementMap.set(replacement.categoryToReplace, replacement.replaceBy);
  }

  const result: AccreditationCategory[] = [];

  for (const category of categories) {
    const replacement = replacementMap.get(category.value);

    if (replacement) {
      result.push(...replacement);
    } else {
      result.push(category);
    }
  }

  return result;
};

const usOptionsList = (entityType: EntityType) => {
  switch (entityType) {
    case EntityTypes.CORPORATION:
      return usCorporationOptions;
    case EntityTypes.TRUST:
      return usTrustOptions;
    default:
      return usIndividualOptions;
  }
};

const caOptionsList = (entityType: EntityType) => {
  switch (entityType) {
    case EntityTypes.CORPORATION:
      return caCorporationOptions;
    case EntityTypes.TRUST:
      return caTrustOptions;
    default:
      return caIndividualOptions;
  }
};

// Returns the categories and type for the accreditation options for US and CA.
export const accreditationCategories = (
  entityType: EntityType = EntityTypes.INDIVIDUAL,
  replacements: AccreditationCategoryReplacement[] = []
): {usCategories: Categories; caCategories: Categories} => {
  // Return the options based on the country and the entity type.
  const usOptionsDefault = usOptionsList(entityType);
  const caOptionsDefault = caOptionsList(entityType);

  const usReplacements = replacements.filter(
    replacement =>
      replacement.country === Countries.US &&
      replacement.entityTypes.includes(entityType)
  );
  const caReplacements = replacements.filter(
    replacement =>
      replacement.country === Countries.CA &&
      replacement.entityTypes.includes(entityType)
  );

  const usOptions = replaceCategories(usOptionsDefault, usReplacements);
  const caOptions = replaceCategories(caOptionsDefault, caReplacements);

  const getCategories = (options: AccreditationCategory[]) => {
    return {
      main: options.filter(({isAdditional}) => !isAdditional),
      additional: options.filter(({isAdditional}) => !!isAdditional),
      all: options.reduce((acc, option) => {
        // If it has subcategories we do not allow the user to select the category which means it is not applicable.
        if (option.subcategories) {
          option.subcategories?.forEach(subOption => {
            acc.push(subOption);
          });
        } else {
          acc.push(option);
        }
        return acc;
      }, [] as AccreditationCategory[]),
    };
  };

  return {
    usCategories: getCategories(usOptions),
    caCategories: getCategories(caOptions),
  };
};

export function isAcknowledgementRequired(
  categories: Categories,
  accreditedCategoryStore: string,
  subcategorySelected: string
): boolean {
  return (
    categories?.all?.some(
      category =>
        category.isAcknowledgementCheck &&
        (category.value === accreditedCategoryStore ||
          category.value === subcategorySelected)
    ) ?? false
  );
}

// US categories
export const usAccreditedCategory = writable<string>('');
export const usSubcategorySelected = writable<string>('');

// CA categories
export const caAccreditedCategory = writable<string>('');
export const caSubcategorySelected = writable<string>('');
export const isCaAcknowledgementChecked = writable(false);
export const showAcknowledgementCheckbox = writable(false);
