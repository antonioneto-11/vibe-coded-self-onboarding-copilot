import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as Switch} from './Switch.svelte';

export const switchTvProps = tv({
  slots: {
    base: `
      bg-[--switch-slots-base-bg-color-default]
      after:bg-[--switch-slots-handle-bg-color-default]
      rounded-[--switch-slots-base-border-radius]
      after:top-[2px]
      after:left-[2px]
      after:border-none
      after:rounded-[--switch-slots-handle-border-radius]
      peer-checked:bg-[--switch-variants-checked-true-base-bg-color-default]
      peer-checked:after:bg-[--switch-variants-checked-true-handle-bg-color-default]
      after:rounded-full
      after:transition-all
      outline
      outline-offset-[-1px]
      outline-[1px]
      outline-[--switch-slots-base-border-color-default]
      peer-checked:outline-[--switch-variants-checked-true-base-border-width-default]
      peer-checked:outline-[--switch-variants-checked-true-base-bg-color-default]
    `,
  },
  variants: {
    size: {
      '20dp': {
        base: `
          h-[--switch-variants-size-20dp-base-height]
          w-[--switch-variants-size-20dp-base-width]
          after:h-[--switch-variants-size-20dp-handle-height]
          after:w-[--switch-variants-size-20dp-handle-width]
          peer-checked:after:translate-x-[--switch-variants-size-20dp-handle-offsets]
        `,
      },
      '24dp': {
        base: `
          h-[--switch-variants-size-24dp-base-height]
          w-[--switch-variants-size-24dp-base-width]
          after:h-[--switch-variants-size-24dp-handle-height]
          after:w-[--switch-variants-size-24dp-handle-width]
          peer-checked:after:translate-x-[--switch-variants-size-24dp-handle-offsets]
        `,
      },
      '28dp': {
        base: `
          h-[--switch-variants-size-28dp-base-height]
          w-[--switch-variants-size-28dp-base-width]
          after:h-[--switch-variants-size-28dp-handle-height]
          after:w-[--switch-variants-size-28dp-handle-width]
          peer-checked:after:translate-x-[--switch-variants-size-28dp-handle-offsets]
        `,
      },
    },
    disabled: {
      false: {
        base: `
          hover:bg-[--switch-slots-base-bg-color-hover]
          hover:after:bg-[--switch-slots-handle-bg-color-hover]
          active:bg-[--switch-slots-base-bg-color-active]
          active:after:bg-[--switch-slots-handle-bg-color-active]
          focus:bg-[--switch-slots-base-bg-color-focus]
          peer-focus:ring-[--switch-slots-base-border-color-focus]
          focus:border-[--switch-slots-base-border-width-focus]
          focus:after:bg-[--switch-slots-handle-bg-color-focus]
          peer-checked:active:bg-[--switch-variants-checked-true-base-bg-color-active]
          peer-checked:active:outline-[--switch-variants-checked-true-base-bg-color-active]
          peer-checked:hover:bg-[--switch-variants-checked-true-base-bg-color-hover]
          peer-checked:hover:outline-[--switch-variants-checked-true-base-bg-color-hover]
          peer-checked:focus:bg-[--switch-variants-checked-true-base-bg-color-focus]
          peer-checked:focus:outline-[--switch-variants-checked-true-base-bg-color-focus]
          peer-disabled:bg-[--switch-slots-base-bg-color-disabled]
          peer-disabled:after:bg-[--switch-slots-handle-bg-color-disabled]
          peer-disabled:outline-[--switch-slots-base-border-color-disabled]
          peer-disabled:peer-checked:bg-[--switch-variants-checked-true-base-bg-color-disabled]
          peer-disabled:peer-checked:after:bg-[--switch-variants-checked-true-handle-bg-color-disabled]
          peer-disabled:outline-[--switch-slots-base-border-color-disabled]
          peer-disabled:peer-checked:outline-[--switch-variants-checked-true-base-bg-color-disabled]
          hover:peer-disabled:after:bg-[--switch-slots-handle-bg-color-disabled]
          hover:peer-disabled:bg-[--switch-slots-base-bg-color-disabled]
          hover:peer-disabled:outline-[--switch-slots-base-border-color-disabled]
          hover:peer-disabled:peer-checked:bg-[--switch-variants-checked-true-base-bg-color-disabled]
          hover:peer-disabled:peer-checked:after:bg-[--switch-variants-checked-true-handle-bg-color-disabled]
          hover:peer-disabled:peer-checked:outline-[--switch-variants-checked-true-base-bg-color-disabled]
        `,
      },
      true: {
        base: `
          bg-[--switch-slots-base-bg-color-disabled]
          after:bg-[--switch-slots-handle-bg-color-disabled]
          peer-checked:bg-[--switch-variants-checked-true-base-bg-color-disabled]
          peer-checked:after:bg-[--switch-variants-checked-true-handle-bg-color-disabled]
          outline-[--switch-slots-base-border-color-disabled]
          peer-checked:outline-[--switch-variants-checked-true-base-bg-color-disabled]
        `,
      },
    },
  },
  defaultVariants: {
    size: '24dp',
    disabled: false,
  },
});

export type SwitchTVProps = VariantProps<typeof switchTvProps>;

export type SwitchOwnProps = Partial<{}>;

export type SwitchProps = SwitchTVProps & SwitchOwnProps & Class;

export {Switch};
