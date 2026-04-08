import {default as MaskedInput} from './MaskedInput.svelte';
import {default as MaskedInputV2} from './MaskedInputV2.svelte';
import type {BaseInputProps} from 'Catalyst/components/BaseInput';
import type {FactoryOpts} from 'imask';

export type MaskedInputProps = BaseInputProps &
  Partial<{
    unmask: string | boolean;
    caretPosition: number;
    showPlaceholder: boolean;
    ref: HTMLInputElement | null;
  }> & {iMaskOptions: FactoryOpts};

export type MaskedInputPropsV2 = BaseInputProps &
  Partial<{
    unmask: string | boolean;
    dangerousUnmask: string | boolean;
    caretPosition: number;
    showPlaceholder: boolean;
    ref: HTMLInputElement | null;
    mask: string | RegExp | Array<string | RegExp> | null;
  }> & {iMaskOptions?: FactoryOpts};

export {MaskedInput, MaskedInputV2};
