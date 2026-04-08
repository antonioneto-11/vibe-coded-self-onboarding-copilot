<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import BonusPercentageInput from 'Components/deals/IncentiveTiers/Common/BonusPercentageInput.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';

  export let incentiveTier: IncentiveTier;

  const handleSwitchChange = (e: Event) => {
    const checked = (e.target as HTMLInputElement).checked;
    discountSwitchState = checked;
    if (!checked) {
      incentiveTier.discountPercentage = null;
    }
  };

  let discountSwitchState = !!incentiveTier.discountPercentage;
</script>

<div
  class={`border p-3 rounded-2xl bg-[#f9fafb] !mt-[0.25rem] ${
    discountSwitchState ? '!border-[#ABD6D3]' : '!border-[#EAECF0]'
  }`}
  data-testid="discount-container"
>
  <div class="flex justify-between text-center">
    <div class="flex text-center content-center gap-2">
      <Icon name="percent" size="24dp" class="text-[#667085]" />
      <h2
        class="font-inter text-[0.875rem] font-medium self-center leading-[1.25rem] text-left text-[#1D2939]"
      >
        Bonus Shares
      </h2>
    </div>
    <Switch
      checked={discountSwitchState}
      name="discountSwitch"
      on:change={handleSwitchChange}
    />
  </div>

  {#if discountSwitchState}
    <div class="flex flex-col">
      <BonusPercentageInput
        label="Bonus percent"
        bind:value={incentiveTier.discountPercentage}
        id="discountPercentage"
        name="discountPercentage"
        testId="discount-percentage"
      />
    </div>
  {/if}
</div>
