import {default as TextArea} from './TextArea.svelte';
import type {BaseInputProps} from 'Catalyst/components/BaseInput';
import {baseInputTvProps} from 'Catalyst/components/BaseInput';
import {type VariantProps, tv} from 'tailwind-variants';
import {
  textAreaVariantInputValueInputSlotPx,
  textAreaVariantInputValueInputSlotPy,
  textAreaSlotsBaseItemSpacing,
  textAreaSlotsBaseResizingW,
  textAreaSlotsBaseResizingH,
} from 'Catalyst/tokens/output/text-area';

export const textAreaTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    input: `
      px-[${textAreaVariantInputValueInputSlotPx}]
      py-[${textAreaVariantInputValueInputSlotPy}]
      gap-[${textAreaSlotsBaseItemSpacing}]
      ${textAreaSlotsBaseResizingW}
      ${textAreaSlotsBaseResizingH}
      resize-none
    `,
  },
  variants: {
    invalid: {
      true: {
        input: 'text-[#CF484C]',
      },
    },
  },
  defaultVariants: {
    invalid: false,
    disabled: false,
  },
});

export type TextAreaOwnProps = Partial<{
  label: string;
  placeholder: string;
  labelTestId?: string;
  inputTestId?: string;
  disabled: boolean;
}>;

export type TextAreaTvProps = VariantProps<typeof textAreaTvProps>;
export type TextAreaProps = BaseInputProps & TextAreaTvProps & TextAreaOwnProps;

export {TextArea};
