import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {default as Tabs} from './Tabs.svelte';

export const tabsTvProps = tv({
  slots: {
    base: `
      bg-[#F9FAFB]
      flex
      items-center
      outline-1
      !outline-[#F2F4F7]
      p-[0.1875rem]
      rounded-full
      space-x-2
    `,
  },
});

export type TabsTvProps = VariantProps<typeof tabsTvProps>;

export type TabsOwnProps = Partial<{}>;

export type TabsProps = TabsTvProps & TabsOwnProps & Class;

export {Tabs};
