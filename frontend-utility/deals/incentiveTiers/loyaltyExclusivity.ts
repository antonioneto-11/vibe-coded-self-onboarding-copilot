import {get} from 'svelte/store';
import {
  type IncentiveOption,
  freeSharesOptions,
  incentiveOptionsStore,
} from 'Store/deals/incentiveTiers/optionsStore';

const isLoyalty = (option: IncentiveOption): boolean => {
  return freeSharesOptions.some(
    freeSharesOption => freeSharesOption.title === option.title
  );
};

const reenableLoyaltyOptions = (currentOptions: IncentiveOption[]) => {
  const anyDisabledOption = currentOptions.find(
    option => isLoyalty(option) && option.disabled
  );

  // Re-enable all options if at least one is disabled
  if (anyDisabledOption) {
    const updatedOptions = currentOptions.map(option => {
      if (!isLoyalty(option)) return option;

      return {
        ...option,
        disabled: false,
      };
    });

    incentiveOptionsStore.set(updatedOptions);
  }
};

const disableLoyaltyOptions = (
  newlyEnabledOption: IncentiveOption,
  currentOptions: IncentiveOption[]
) => {
  const updatedOptions = currentOptions.map(option => {
    if (!isLoyalty(option) || option === newlyEnabledOption) return option;

    return {
      ...option,
      disabled: true,
    };
  });

  incentiveOptionsStore.set(updatedOptions);
};

export const toggleLoyaltyExclusivity = (option: IncentiveOption): void => {
  const currentOptions = get(incentiveOptionsStore);

  if (!isLoyalty(option)) return;

  if (!option.checked) {
    reenableLoyaltyOptions(currentOptions);
    return;
  }

  disableLoyaltyOptions(option, currentOptions);
};
