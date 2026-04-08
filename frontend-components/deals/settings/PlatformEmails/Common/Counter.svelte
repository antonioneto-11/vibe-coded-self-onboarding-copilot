<script lang="ts">
  import {IconButton} from 'Catalyst/components/IconButton';
  import {createEventDispatcher} from 'svelte';

  export let value: number = 0;
  export let minValue: number = 0;

  const dispatchEvent = createEventDispatcher();

  const handleAdd = () => {
    value += 1;
    dispatchChange();
  };

  const handleRemove = () => {
    if (value <= minValue) return;

    value -= 1;
    dispatchChange();
  };

  const handleChange = event => {
    const newValue = parseInt(event.target.value);

    if (isNaN(newValue) || newValue < minValue) {
      value = minValue;
    }

    dispatchChange();
  };

  const dispatchChange = () => {
    dispatchEvent('change', value);
  };
</script>

<div class="text-[#475466] text-xs font-medium leading-tight">Send every</div>
<div
  class="h-8 bg-white rounded-[32px] border border-[#eaecf0] justify-start items-start inline-flex text-gray-500"
  data-testid="counter-container"
>
  <IconButton
    data-testid="counter-remove-button"
    size="sm"
    icon="remove"
    class="py-1"
    on:click={handleRemove}
  />
  <div class="inline-flex flex-col items-center justify-center h-8 gap-2 p-1">
    <input
      data-testid="counter-input-field"
      type="number"
      min={minValue}
      class="counter-input !w-5 text-center text-gray-800 text-xs font-medium leading-tight bg-transparent h-2"
      bind:value
      on:change={handleChange}
    />
  </div>
  <IconButton
    data-testid="counter-add-button"
    size="sm"
    icon="add"
    class="py-1"
    on:click={handleAdd}
  />
</div>

<style lang="scss">
  .counter-input {
    all: unset;
    appearance: textfield;
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }

    &:focus,
    &:active {
      border: none;
      outline: none;
      box-shadow: none;
    }
  }
  input[type='number'] {
    -moz-appearance: textfield;
  }
</style>
