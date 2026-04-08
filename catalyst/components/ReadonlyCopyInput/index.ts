import type {TextInputProps} from 'Catalyst/components/TextInput';
import type {Class} from 'Catalyst/class';
import {default as ReadonlyCopyInput} from './ReadonlyCopyInput.svelte';

export type ReadonlyCopyInputOwnProps = {
  value: string;
  id: string;
  name?: string;
};

export type ReadonlyCopyInputProps = TextInputProps &
  ReadonlyCopyInputOwnProps &
  Class;

export {ReadonlyCopyInput};
