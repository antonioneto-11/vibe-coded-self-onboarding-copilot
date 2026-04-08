import {default as SecureMaskedInput} from './SecureMaskedInput.svelte';
import type {MaskedInputProps} from 'Catalyst/components/MaskedInput';

export type SecureMaskedInputProps = Omit<
  MaskedInputProps,
  'iMaskOptions' | 'ref'
> & {mask: string};

export {SecureMaskedInput};
