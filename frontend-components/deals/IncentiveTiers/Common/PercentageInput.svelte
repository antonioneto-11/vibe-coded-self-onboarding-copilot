<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import type {FieldsSetter, Obj} from '@felte/common';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import {formatPercentage} from 'Utility/formatters/percentage';

  export let label: string;
  export let value: number;
  export let displayValue: string = null;
  export let id: string;
  export let testId: string = '';
  export let name: string;
  export let min = 1;
  export let max = 99;
  export let fractionDigits: number = 1;

  const formManagerContext = getContext<{
    setFields: FieldsSetter<Obj, string>;
  }>('formManager');

  const inputMode = fractionDigits === 0 ? 'numeric' : 'decimal';
  const inputStep =
    fractionDigits === 0 ? '1' : `0.${'0'.repeat(fractionDigits - 1)}1`;

  const updateDisplayFromProp = () => {
    displayValue = formatPercentage(value, fractionDigits);

    if (formManagerContext?.setFields)
      formManagerContext.setFields(name, parseFloat(displayValue));
  };

  const handleInputChange = (event: Event) => {
    const input = event.target as HTMLInputElement;

    if (fractionDigits !== 0) {
      const [whole, fraction = ''] = input.value.split('.');
      if (fraction.length > fractionDigits) {
        input.value = `${whole}.${fraction.slice(0, fractionDigits)}`;
      }
    }

    const newValue = parseFloat(input.value);

    if (!isNaN(newValue)) {
      value = newValue / 100;
    } else {
      value = 0;
    }
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (
      fractionDigits === 0 &&
      (event.key === '.' ||
        event.key === ',' ||
        event.key === 'e' ||
        event.key === 'E')
    ) {
      event.preventDefault();
    }
  };

  onMount(updateDisplayFromProp);
</script>

<label
  for={id}
  class="mt-2 mb-2 font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#1D2939]"
>
  {label}
</label>
<Input newLayout={false} containerClass="flex flex-col mb-[1rem]" {name}>
  <div class="relative" slot="input">
    <span
      class="absolute left-3 top-1/2 transform -translate-y-1/2 font-['Avenir_Next'] text-[#667085]"
    >
      %
    </span>
    <input
      type="number"
      inputmode={inputMode}
      {id}
      {name}
      class="px-[0.875rem] py-[0.625rem] pl-[2.25rem] rounded-[0.25rem] border border-[#D0D5DD] shadow-[0px_1px_2px_0px_#1018280D] w-full"
      data-testid={testId}
      value={displayValue}
      on:input={handleInputChange}
      on:change={handleInputChange}
      on:focusout={updateDisplayFromProp}
      on:keydown={handleKeyDown}
      {min}
      {max}
      step={inputStep}
    />
  </div>
</Input>
