<script lang="ts">
  import {
    dealId,
    isPresetSharesExperimentEnabled,
  } from 'Store/InvestorFlowStore';
  import {personalInfo, jwtToken} from 'Store/InvestorFlowStore';
  import {amountSelection} from 'Store/investorFlow/amountSelectionV2';

  import CommonForm from 'Components/Common/Form/Form.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import SlideLocalWrapper from 'Components/Common/Transitions/SlideLocalWrapper.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import Form from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/Form.svelte';
  import TotalBenefits from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/TotalBenefits.svelte';
  import TimedTierIncentive from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/TimedTierIncentive.svelte';
  import VolumeTier from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/VolumeTier.svelte';

  export let onSubmit: () => void;

  let exchangePrice: boolean = !isPresetSharesExperimentEnabled();

  const loadData = async () => {
    await amountSelection.load(
      $dealId,
      $jwtToken,
      exchangePrice ? {investment_amount: 0} : {number_of_securities: 0}
    );
    $personalInfo.investment_amount =
      $amountSelection.finalInvestmentAmount.amountCents;
  };

  const onExchangePriceChange = () => {
    exchangePrice = !exchangePrice;
  };

  $: disableSubmitButton = $amountSelection.loading || !$amountSelection.valid;
</script>

{#await loadData() then}
  <TimedTierIncentive />

  <CommonForm on:submit={onSubmit} class="flex flex-col items-center">
    <div class="max-w-[28.75rem] px-10 box-border w-full">
      <div
        data-testid="amount-selection-v2-heading"
        class="text-lg font-medium text-[--palettes-neutral-950] mb-3 mt-4"
      >
        How much would you like to invest?
      </div>

      <Form {exchangePrice} {onExchangePriceChange} />

      {#each $amountSelection.messages as message, index}
        <SlideLocalWrapper>
          <SectionNotice class="mt-3" data-testid="message-{index}">
            {message}
          </SectionNotice>
        </SlideLocalWrapper>
      {/each}

      <TotalBenefits />
    </div>

    <VolumeTier {exchangePrice} />

    <div class="max-w-[28.75rem] w-full pt-8 pb-6 px-10">
      <CatalystStyleOverwrite>
        <Button
          label="Continue"
          class="w-full"
          type="button"
          disabled={disableSubmitButton}
          on:click={onSubmit}
          data-testid="amount-selection-v2-submit-button"
        />
      </CatalystStyleOverwrite>
    </div>
  </CommonForm>
{/await}
