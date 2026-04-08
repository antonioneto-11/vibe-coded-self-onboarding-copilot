<script lang="ts">
  import {onMount, tick} from 'svelte';
  import type {
    NumberFilterValue,
    NumberFilterValueChangedCallback,
    MenuCloseCallback,
    NumberFilterConfig,
  } from '.';
  import {MaskedInput} from '../MaskedInput';
  import Button from '../Button/Button.svelte';
  import type {FactoryOpts} from 'imask';

  export let key: string;
  export let value: NumberFilterValue = null;
  export let config: NumberFilterConfig;
  export let onValueChanged: NumberFilterValueChangedCallback;
  export let onMenuClose: MenuCloseCallback;

  $: minPlaceholder = config.minPlaceholder ?? 'No minimum';
  $: maxPlaceholder = config.maxPlaceholder ?? 'No maximum';

  const iMaskOptions: FactoryOpts = {
    mask: Number,
    scale: 0,
    thousandsSeparator: '',
    padFractionalZeros: false,
    normalizeZeros: true,
    radix: '.',
    mapToRadix: ['.'],
    autofix: true,
  };

  let minValue = '';
  let maxValue = '';
  let lastSyncedValue: NumberFilterValue = null;
  let minInputRef: HTMLInputElement | null = null;
  let validationError = '';

  $: {
    if (value !== lastSyncedValue) {
      lastSyncedValue = value;
      if (value) {
        minValue = value.min !== null ? String(value.min) : '';
        maxValue = value.max !== null ? String(value.max) : '';
      } else {
        minValue = '';
        maxValue = '';
      }
      validationError = '';
    }
  }

  const handleMinInput = () => {
    if (validationError) {
      validationError = '';
    }
  };

  const handleMaxInput = () => {
    if (validationError) {
      validationError = '';
    }
  };

  const handleApplyRange = () => {
    const min = minValue.trim() ? parseFloat(minValue) : null;
    const max = maxValue.trim() ? parseFloat(maxValue) : null;

    if (min !== null && max !== null && min >= max) {
      validationError = 'Minimum value must be less than maximum value';
      if (minInputRef) {
        minInputRef.focus();
      }
      return;
    }

    validationError = '';

    if (min === null && max === null) {
      onValueChanged(key, null);
    } else {
      onValueChanged(key, {
        min,
        max,
      });
    }
    onMenuClose();
  };

  onMount(async () => {
    await tick();
    if (minInputRef) {
      minInputRef.focus();
    }
  });
</script>

<form
  class="p-3 flex flex-col gap-3 max-w-[200px] w-full"
  on:submit|preventDefault={handleApplyRange}
>
  <MaskedInput
    label="Min"
    bind:value={minValue}
    placeholder={minPlaceholder}
    {iMaskOptions}
    unmask={true}
    size="40dp"
    inputTestId={`filter-number-min-${key}`}
    bind:ref={minInputRef}
    invalid={!!validationError}
    on:input={handleMinInput}
  />
  <MaskedInput
    label="Max"
    bind:value={maxValue}
    placeholder={maxPlaceholder}
    {iMaskOptions}
    unmask={true}
    size="40dp"
    inputTestId={`filter-number-max-${key}`}
    invalid={!!validationError}
    on:input={handleMaxInput}
  />
  {#if validationError}
    <p class="text-sm text-red-600" data-testid={`filter-number-error-${key}`}>
      {validationError}
    </p>
  {/if}
  <Button
    label="Apply"
    size="40dp"
    type="submit"
    data-testid={`filter-number-apply-${key}`}
  />
</form>
