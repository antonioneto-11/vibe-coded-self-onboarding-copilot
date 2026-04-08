<script lang="ts">
  import {onDestroy} from 'svelte';
  import {uid} from 'uid';
  import {type MaskedInputPropsV2} from '.';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {imask} from '@imask/svelte';
  import IMask from 'imask';
  import type {FactoryArg, InputMask} from 'imask';
  import {createField} from 'felte';

  type $$Props = MaskedInputPropsV2;

  export let id: MaskedInputPropsV2['id'] = uid();
  export let inputTestId: MaskedInputPropsV2['inputTestId'] = `${id}-masked-input`;
  export let labelTestId: MaskedInputPropsV2['labelTestId'] =
    'masked-input-label';
  export let value: MaskedInputPropsV2['value'] = '';
  export let dangerousUnmask: MaskedInputPropsV2['dangerousUnmask'] = true;
  export let mask: MaskedInputPropsV2['mask'] = null;
  export let iMaskOptions: MaskedInputPropsV2['iMaskOptions'] = {};
  export let caretPosition: MaskedInputPropsV2['caretPosition'] = 1;
  export let placeholder: MaskedInputPropsV2['placeholder'] = '';
  export let name: MaskedInputPropsV2['name'] = '';
  export let size: MaskedInputPropsV2['size'] = undefined;
  export let style: MaskedInputPropsV2['style'] = undefined;
  export let ref: HTMLInputElement | null = null;

  let iMaskRef: InputMask<FactoryArg>;
  let maskedValue: MaskedInputPropsV2['value'] = '';

  const initialValue = value;

  const {field, onInput, onBlur} = createField({
    name,
    defaultValue: initialValue,
  });

  $: actualOptions = {
    ...iMaskOptions,
    ...(mask && !iMaskOptions.mask ? {mask} : {}),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any;

  $: {
    if (ref && actualOptions) {
      if (!iMaskRef) {
        iMaskRef = IMask(ref, actualOptions);
        iMaskRef.on('accept', () => {
          value = getValue();
          maskedValue = iMaskRef.value;
          caretPosition = iMaskRef.el.selectionStart;

          onInput(value);
        });
        iMaskRef.on('complete', () => {
          value = getValue();
          maskedValue = iMaskRef.value;

          onInput(value);
        });
      } else {
        // Update options if they change but preserve caret position instead of moving to the end of the input
        const caretPosition = iMaskRef.el.selectionStart;
        iMaskRef.updateOptions(actualOptions);
        ref.setSelectionRange(caretPosition, caretPosition);
      }
      // Sync value whenever it changes externally
      if (getValue() !== value) {
        writeValue(value);
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getValue = (): any => {
    if (dangerousUnmask === 'typed') return iMaskRef.typedValue;
    if (dangerousUnmask) return iMaskRef.unmaskedValue;
    return iMaskRef.value;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setValue = (v: any): void => {
    v = v === null || v === undefined ? '' : v;
    if (dangerousUnmask === 'typed') iMaskRef.typedValue = v;
    else if (dangerousUnmask) iMaskRef.unmaskedValue = v;
    else iMaskRef.value = v;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const writeValue = (v: any): void => {
    if (
      getValue() !== v ||
      // handle cases like Number('') === 0,
      // for details see https://github.com/uNmAnNeR/imaskjs/issues/134
      (typeof v !== 'string' && value === '' && !iMaskRef.el.isActive)
    ) {
      setValue(v);
    }
  };

  onDestroy(() => {
    if (iMaskRef) iMaskRef.destroy();
    iMaskRef = undefined;
  });
</script>

<BaseInput
  {...$$restProps}
  {id}
  {inputTestId}
  {labelTestId}
  {placeholder}
  bind:ref
  action={node => imask(node, iMaskRef)}
  on:blur={onBlur}
  on:click
  on:input
  value={maskedValue}
  {size}
  {style}
>
  <input
    slot="hidden-input"
    id={`${id}-hidden-input`}
    data-testid={`${inputTestId}-hidden`}
    type="hidden"
    bind:value
    use:field
    {name}
  />
  <slot name="prefix" slot="prefix" />
  <slot name="suffix" slot="suffix" />
</BaseInput>
