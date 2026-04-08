import type {Avatar as AvatarPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {avatarSlotsBaseResizingW} from 'Catalyst/tokens/output/avatar/avatar';
import {default as Avatar} from './Avatar.svelte';

export const avatarTvProps = tv({
  slots: {
    base: `
      ${avatarSlotsBaseResizingW}
      bg-[--avatar-placeholder-slots-base-surface]
    `,
  },
  variants: {
    rounded: {
      false: `
        rounded-[--avatar-variants-style-rounded-false-border-radius]
      `,
      true: `
        rounded-[--avatar-variants-style-rounded-true-border-radius]
      `,
    },
    size: {
      lg: {
        base: `
          h-[--avatar-variants-size-lg-base-height]
          w-[--avatar-variants-size-lg-base-width]
        `,
      },
      md: {
        base: `
          h-[--avatar-variants-size-md-base-height]
          w-[--avatar-variants-size-md-base-width]
        `,
      },
      sm: {
        base: `
          h-[--avatar-variants-size-sm-base-height]
          w-[--avatar-variants-size-sm-base-width]
        `,
      },
      xl: {
        base: `
          h-[--avatar-variants-size-xl-base-height]
          w-[--avatar-variants-size-xl-base-width]
        `,
      },
      xs: {
        base: `
          h-[--avatar-variants-size-xs-base-height]
          w-[--avatar-variants-size-xs-base-width]
        `,
      },
    },
  },
  defaultVariants: {
    rounded: false,
    size: 'sm',
  },
});

export type AvatarPrimitiveProps = ComponentProps<AvatarPrimitive>;

export type AvatarTVProps = VariantProps<typeof avatarTvProps>;

export type AvatarProps = Pick<
  AvatarPrimitiveProps,
  'alt' | 'rounded' | 'src'
> &
  AvatarTVProps &
  Class;

export {Avatar};
