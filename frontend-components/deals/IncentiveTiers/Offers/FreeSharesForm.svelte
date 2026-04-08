<script lang="ts">
  import {
    LoyaltyType,
    type IncentiveTier,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import RadioGroup from 'Components/deals/IncentiveTiers/Common/RadioGroup.svelte';

  export let incentiveTier: IncentiveTier;
</script>

<h5 class="!mb-2 text-gray-700 font-inter text-sm font-medium leading-5">
  Loyalty
</h5>

<div
  class="border border-[#EAECF0] p-[1rem] rounded-2xl mb-[1.5rem]"
  data-testid="free-shares-form"
>
  <p
    class="font-inter text-[0.875rem] font-normal leading-[1.25rem] text-left text-[#475467] p-[0.25rem_0.5rem]"
  >
    Select who can avail of the incentive. All the investors/contacts that
    satisfy the condition will automatically get the incentive.
  </p>
  <div class="mt-4 space-y-2">
    <RadioGroup
      options={[
        {title: 'All existing investors', value: LoyaltyType.EXISTING},
        {
          title: 'Anyone who has reserved in a reservation campaign',
          value: LoyaltyType.RESERVATION,
        },
      ]}
      bind:selectedValue={incentiveTier.loyaltyType}
      name="radioFreeShares"
    />
  </div>
</div>
