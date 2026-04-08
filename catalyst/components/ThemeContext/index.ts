import {default as ThemeContext} from './ThemeContext.svelte';
import type {BrandColor, Background, CssColor} from 'Catalyst/utility/theme';
import {get} from 'svelte/store';
import {getContext} from 'svelte';
import type {Writable} from 'svelte/store';

export type Size = '56dp' | '40dp';
export type Style = 'filled' | undefined;

export type CatalystConfig = {
  defaultVariants: {
    size: Size;
    style: Style;
  };
  rootElement?: HTMLElement;
};

export type ThemeContextProps = {
  brandColor: CssColor;
  backgroundColor: Background;
  overrideParentTheme: boolean;
  brandColors: BrandColor[];
  brandFontFamily: string;
  catalystConfig?: CatalystConfig;
};

export {ThemeContext};

export const newStyleConfig = {
  defaultVariants: {size: '56dp', style: 'filled'},
} as CatalystConfig;

export const getGapClass = () => {
  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');
  const size = get(catalystConfig)?.defaultVariants?.size;
  return size ? `gap-${size}` : 'gap-40dp';
};

export const getPaddingClass = () => {
  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');
  const size = get(catalystConfig)?.defaultVariants?.size;
  return size ? `padding-${size}` : 'padding-40dp';
};
