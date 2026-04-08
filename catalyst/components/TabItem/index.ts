import {type ComponentProps} from 'svelte';
import type {TabItem as TabItemPrimitive} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {default as TabItem} from './TabItem.svelte';

export const tabItemTvProps = tv({
  slots: {
    base: `
      *:rounded-full
      *:px-3
      *:py-2
      *:*:flex
      *:*:items-center
      *:*:gap-2
    `,
    title: `
      text-[#667085]
      text-sm
      font-medium
    `,
  },
});

export type TabItemPrimitiveProps = ComponentProps<TabItemPrimitive>;

export type TabItemTvProps = VariantProps<typeof tabItemTvProps>;

export type TabItemOwnProps = Partial<{
  badge: string;
  selected: TabItemPrimitiveProps['open'];
  title: string;
  disabled: boolean;
}>;

export type TabItemProps = TabItemTvProps & TabItemOwnProps & Class;

export {TabItem};
