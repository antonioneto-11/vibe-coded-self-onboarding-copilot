<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import RadioGroup from 'Components/deals/IncentiveTiers/Common/RadioGroup.svelte';
  import EmailDatePicker from './EmailDatePicker.svelte';
  import {LoyaltyType} from 'Types/incentiveTier/incentiveTierTypes';
  import Input from 'Components/Common/FormManager/Input.svelte';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import {
    dealDetailsStore,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {getDealIdFromUrl} from 'Utility/url';
  import {onMount} from 'svelte';
  import {fetchDeal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import Notifications from 'Components/Common/Notifications.svelte';

  export let incentiveTier: IncentiveTier;

  const decrementMaxUsage = () => {
    if (incentiveTier.maxUsage > 1) {
      incentiveTier.maxUsage--;
      incentiveTier = {...incentiveTier};
    }
  };

  const incrementMaxUsage = () => {
    incentiveTier.maxUsage++;
    incentiveTier = {...incentiveTier};
  };

  const loadPlatformEmail = async () => {
    const dealId = getDealIdFromUrl();

    try {
      await fetchDeal(dealId);

      dealDetailsStore.update(curr => ({
        ...curr,
        id: Number(dealId),
      }));

      await platformEmailsStore.loadPlatformEmails();
    } catch (error) {
      console.error(error);
    }
  };

  const criteriaOptions = [
    {title: 'All existing investors', value: LoyaltyType.EXISTING},
    // {title: 'Contacts with custom tags', value: LoyaltyType.CUSTOM},
  ];

  onMount(async () => {
    await loadPlatformEmail();
  });
</script>

<h5 class="!mb-2 text-gray-700 font-inter text-sm font-medium leading-5">
  Consumable code
</h5>
<div
  class="border border-[#EAECF0] p-[1rem] rounded-2xl mb-[1.5rem]"
  data-testid="consumable-codes-form"
>
  <div class="flex flex-col">
    <label
      for="code"
      class="mb-[0.38rem] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#344054]"
    >
      Enter code
    </label>

    <Input
      name="codePostfix"
      id="consumableCode"
      placeholder="xxxxxx"
      data-testid="code-input"
      bind:value={incentiveTier.codePostfix}
    />

    <div
      class="flex p-3 items-start gap-2 self-stretch text-sm text-[#475467] !rounded-lg !bg-[#ECF1FB] !rounded-[0.75rem] mb-[1rem]"
    >
      <Icon name="info" size="20dp" class="text-[#4C74C9]" />
      <span
        class="text-[#4C74C9] font-inter text-[0.875rem] font-normal leading-[1.25rem]"
      >
        Codes have a unique character string generated specifically for each
        investor.
      </span>
    </div>
  </div>
  <div
    class="flex items-center justify-between mb-[1rem] pt-[0.5rem] pb-[0.5rem]"
  >
    <span
      class="text-[#1D2939] font-inter text-[0.875rem] font-normal leading-[1.25rem]"
    >
      Set usage limit per code
    </span>
    <div class="flex items-center gap-4">
      <span
        class="text-[#475467] font-inter text-[0.75rem] font-medium leading-[1.25rem]"
      >
        Usage per code generated
      </span>
      <div class="flex items-center border border-[#D0D5DD] rounded-full">
        <button
          type="button"
          on:click={decrementMaxUsage}
          class="flex items-center justify-center w-6 h-6 rounded-full hover:bg-[#F9FAFB]"
          aria-label="Decrease usage limit"
        >
          <Icon name="remove" size="20dp" class="text-gray-500" />
        </button>
        <div
          class="flex items-center justify-center w-6 h-6 bg-white rounded-full"
        >
          <span class="text-[#344054] text-sm" data-testid="usage-limit"
            >{incentiveTier.maxUsage}</span
          >
          <input
            type="number"
            name="maxUsage"
            class="hidden"
            bind:value={incentiveTier.maxUsage}
            min="1"
          />
        </div>
        <button
          type="button"
          on:click={incrementMaxUsage}
          class="flex items-center justify-center w-6 h-6 rounded-full hover:bg-[#F9FAFB]"
          aria-label="Increase usage limit"
        >
          <Icon name="add" size="20dp" class="text-gray-500" />
        </button>
      </div>
    </div>
  </div>
  <div class="w-full h-[0.0625rem] bg-[#EAECF0] mb-[0.75rem]" />
  <h4
    class="text-[#667085] font-inter text-[0.875rem] font-normal leading-[1.25rem] my-[0.75rem]"
  >
    Share settings
  </h4>
  <div class="mt-4 space-y-2">
    <h5
      class="text-[#1D2939] font-inter text-[0.875rem] font-normal leading-[1.25rem] mb-[0.5rem]"
    >
      Who to share codes with
    </h5>
    <!--
    {
      title: 'Anyone who has reserved in a reservation campaign',
      value: 'reservation-campaign',
    },
    -->
    <RadioGroup
      options={criteriaOptions}
      bind:selectedValue={incentiveTier.loyaltyType}
      name="loyaltyType"
    />
    <EmailDatePicker bind:incentiveTier />
  </div>
  <Notifications />
</div>
