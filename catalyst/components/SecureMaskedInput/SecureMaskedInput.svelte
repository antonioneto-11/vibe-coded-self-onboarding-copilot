<script lang="ts">
  import {onDestroy} from 'svelte';
  import {MaskedInput} from 'Catalyst/components/MaskedInput';
  import {IconButton} from 'Catalyst/components/IconButton';
  import type {IconButtonProps} from 'Catalyst/components/IconButton';
  import {useSecureMask} from './getIMaskOptions';
  import type {SecureMaskedInputProps} from '.';

  export let mask: SecureMaskedInputProps['mask'] = '';
  export let value: SecureMaskedInputProps['value'] = '';
  export let disabled: SecureMaskedInputProps['disabled'] = false;
  export let size: SecureMaskedInputProps['size'] = undefined;
  export let style: SecureMaskedInputProps['style'] = undefined;

  let inputElement: HTMLInputElement = null;
  let showPlaceholder = false;

  let isSecure = true;
  let caretPosition = 1;

  const getIMaskOptions = useSecureMask(value);

  let hideLastChar = !!value;
  let hasRendered = false;

  let timer: ReturnType<typeof setTimeout>;

  $: value && hideLastCharOnTimeout();

  const hideLastCharOnTimeout = () => {
    if (hasRendered) {
      hideLastChar = false;
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!hasRendered) {
        hasRendered = true;
      }
      hideLastChar = true;
    }, 3000);
  };

  $: iMaskOptions = getIMaskOptions(
    mask,
    value,
    isSecure,
    hideLastChar,
    caretPosition
  );

  onDestroy(() => {
    clearTimeout(timer);
  });

  const getIconSize = (
    maskedInputSize: SecureMaskedInputProps['size']
  ): IconButtonProps['size'] => {
    const sizeMap: Record<string, IconButtonProps['size']> = {
      '40dp': 'md',
      '56dp': 'xl',
    };
    return sizeMap[maskedInputSize] || 'md';
  };
  $: iconSize = getIconSize(size);
</script>

<MaskedInput
  {...$$props}
  {iMaskOptions}
  {size}
  {style}
  bind:caretPosition
  bind:showPlaceholder
  bind:value
  {disabled}
  bind:ref={inputElement}
  on:blur
>
  <IconButton
    slot="suffix"
    icon={isSecure ? 'visibility' : 'visibility_off'}
    size={iconSize}
    class="rounded-[--base-input-slots-base-border-radius] focus-visible:shadow-none focus-visible:bg-[--icon-button-variants-style-standard-surface-hover]"
    on:click={() => {
      isSecure = !isSecure;
      inputElement.focus();
    }}
    on:focus={() => {
      showPlaceholder = true;
    }}
    {disabled}
    aria-label={isSecure ? 'Show' : 'Hide'}
  />
</MaskedInput>
