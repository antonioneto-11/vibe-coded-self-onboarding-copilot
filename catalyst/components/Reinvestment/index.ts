import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';

import type {Class} from 'Catalyst/class';

export const reinvestmentTvProps = tv({
  slots: {
    content: `
      flex
      flex-col
      gap-6
      items-center
    `,
    investMoreButton: `
      w-full
    `,
    currentInvestmentMessage: `
      text-sm
      font-medium
      text-center
      text-[--palettes-neutral-500]
    `,
  },
});

export type ReinvestmentTvProps = VariantProps<typeof reinvestmentTvProps>;

export type ReinvestmentOwnProps = {
  logoUrl: string | null;
  showPoweredByDealmaker: boolean;
  investorFirstName: string;
  companyName: string;
  currentInvestmentAmount: number;
  currentInvestmentCurrency: string;
  currentInvestmentCurrencySymbol: string;
  currentNumberOfShares: number;
  singularSecurityType: string;
  pluralSecurityType: string;
  onInvestMoreClick: () => void;
};

export type ReinvestmentProps = ReinvestmentTvProps &
  ReinvestmentOwnProps &
  Class;

export {default as Reinvestment} from './Reinvestment.svelte';
