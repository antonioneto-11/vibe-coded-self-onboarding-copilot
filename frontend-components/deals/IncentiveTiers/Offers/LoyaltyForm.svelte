<script lang="ts">
  import RadioGroup from '../Common/RadioGroup.svelte';
  import {
    LoyaltyType,
    type IncentiveTier,
  } from 'Types/incentiveTier/incentiveTierTypes';

  export let incentiveTier: IncentiveTier;

  const loyaltyOptions = [
    {
      title: 'All existing investors',
      value: LoyaltyType.EXISTING,
    },
    {
      title: 'Only repeat investors',
      value: LoyaltyType.REPEAT,
    },
    {
      title: 'Anyone who has reserved in a reservation campaign',
      value: LoyaltyType.RESERVATION,
    },
    // {
    //   title: 'Contacts with custom tags',
    //   value: LoyaltyType.CUSTOM
    // }
  ];

  incentiveTier.loyaltyType ??= LoyaltyType.EXISTING;
</script>

<h5 class="!mb-2 text-gray-700 font-inter text-sm font-medium leading-5">
  Loyalty type
</h5>

<div
  class="border border-[#EAECF0] p-[1rem] rounded-2xl mb-[1.5rem]"
  data-testid="loyalty-form"
>
  <p
    class="font-inter text-[0.875rem] font-normal leading-[1.25rem] text-left text-[#475467] p-[0.25rem_0.5rem] mb-4"
  >
    Select who can avail of the incentive. All the investors/contacts that
    satisfy the condition will automatically get the incentive.
  </p>

  <div class="mt-4">
    <RadioGroup
      options={loyaltyOptions}
      bind:selectedValue={incentiveTier.loyaltyType}
      name="loyaltyType"
    />
  </div>
</div>
