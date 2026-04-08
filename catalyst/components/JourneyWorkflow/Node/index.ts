import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {IconProps} from 'Catalyst/components/Icon';

export const baseNodeTvProps = tv({
  slots: {
    waitContainer: `
      bg-[var(--palettes-neutral-800)]
      rounded-lg
      p-1
    `,
    waitTitle: `
      text-[var(--palettes-neutral-0)]
      text-sm
      font-medium
    `,
    mainContainer: `
      flex
      items-center
      gap-4
      mx-auto
      bg-[var(--palettes-neutral-0)]
      rounded-lg
      shadow-sm
      p-4
      w-[30rem]
    `,
    iconContainer: `
      rounded-lg
      w-[2rem]
      h-[2rem]
      p-4
      flex
      items-center
      justify-center
      text-[var(--palettes-neutral-0)]
    `,
    contentContainer: `
      flex
      flex-col
      w-full
      line-clamp-2
    `,
    subject: `
      overflow-hidden
      text-ellipsis
      whitespace-nowrap
    `,
    title: `
      overflow-hidden
      text-[var(--palettes-neutral-500)]
      text-ellipsis
      whitespace-nowrap
      text-xs
      leading-5
      font-normal
    `,
    trailingIconContainer: `
      rounded-full
      w-[2rem]
      h-[2rem]
      p-4
      flex
      items-center
      justify-center
      bg-[var(--palettes-success-50)]
      text-[var(--palettes-success-600)]
    `,
    trailingIconButton: `
      cursor-pointer
      flex
      items-center
      justify-center
    `,
    trailingIcon: '',
  },
  variants: {
    type: {
      wait: {},
      trigger: {
        iconContainer: `
          bg-[var(--palettes-success-500)]
        `,
      },
      email: {
        iconContainer: `
          bg-[var(--palettes-info-500)]
        `,
      },
    },
  },
  defaultVariants: {
    type: 'trigger',
  },
});

export type BaseNodeTvProps = VariantProps<typeof baseNodeTvProps>;

export type BaseNodeOwnProps = {
  title?: string;
  subject?: string;
  leadingIcon?: IconProps['name'];
  type?: BaseNodeTvProps['type'];
  isEditable?: boolean;
  showActionButton?: boolean;
  onEdit?: () => void;
  onPreview?: () => void;
};

export type BaseNodeProps = BaseNodeTvProps & BaseNodeOwnProps;

export {default as BaseNode} from './BaseNode.svelte';
