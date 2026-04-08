import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {default as NavBrand} from './NavBrand.svelte';

export const navBrandTvProps = tv({
  slots: {
    logomark: `
      flex items-center justify-center size-[2.25rem] pt-[0rem] pb-[0rem]
      `,
    logotype: `
      flex items-center justify-start px-[0.5rem] h-[2.25rem]
    `,
  },
});

export type NavBrandTVProps = VariantProps<typeof navBrandTvProps>;

export type NavBrandOwnProps = Partial<{
  collapse: boolean;
}>;

export type NavBrandProps = NavBrandTVProps & NavBrandOwnProps & Class;

export {NavBrand};
