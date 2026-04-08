<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import Input from 'Components/Common/FormManager/Input.svelte';

  export let incentiveTier: IncentiveTier;
  let freeSharesSwitchState = !!incentiveTier.freeShares;
</script>

<div
  class={`border p-3 rounded-2xl bg-[#f9fafb] !mt-[0.25rem] ${
    freeSharesSwitchState ? '!border-[#ABD6D3]' : '!border-[#EAECF0]'
  }`}
>
  <div class="flex justify-between text-center">
    <div class="flex text-center content-center gap-2">
      <Icon name="grid_view" size="24dp" class="text-[#667085]" />
      <h2
        class="font-inter text-[0.875rem] font-medium self-center leading-[1.25rem] text-left text-[#1D2939]"
      >
        Free shares
      </h2>
    </div>
    <Switch bind:checked={freeSharesSwitchState} name="freeSharesSwitch" />
  </div>

  {#if freeSharesSwitchState}
    <div class="flex flex-col">
      <label
        for="number-of-free-shares"
        class="mt-2 mb-2 font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#1D2939]"
      >
        Number of free shares
      </label>
      <Input
        newLayout={false}
        containerClass="flex flex-col mb-[1rem]"
        name="freeShares"
      >
        <input
          type="number"
          id="number-of-free-shares"
          name="freeShares"
          class="px-[0.875rem] py-[0.625rem] rounded-[0.25rem] border border-[#D0D5DD] shadow-[0px_1px_2px_0px_#1018280D]"
          data-testid="number-of-free-shares-input"
          placeholder="Enter the number of shares you want to offer"
          slot="input"
          bind:value={incentiveTier.freeShares}
          min="0"
        />
      </Input>
    </div>
  {/if}
</div>
