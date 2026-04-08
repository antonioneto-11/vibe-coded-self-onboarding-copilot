<script lang="ts">
  import type {CssColor} from 'Catalyst/utility/theme';
  import {
    investor,
    signWhenClickThroughEligible,
    notOwner,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {whiteLabeling} from 'Store/WhiteLabelStore';

  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import RegulationDisclaimer from 'Components/ibex/checkouts/common/RegulationDisclaimer.svelte';
  import Agreements from 'Components/ibex/checkouts/sections/Payment/Agreements.svelte';
  import OnlyOwnerAction from 'Components/ibex/checkouts/common/OnlyOwnerAction.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';

  import {dispatchSignedEvent} from 'Utility/ibex/checkouts/gtmEvents';

  export let handlePayment: () => void | Promise<void> = () => {};
  export let disabled: boolean = false;
  export let isLoading: boolean = false;
  export let buttonName = 'Pay & Submit';

  $: brandColor = $whiteLabeling.primary_color as CssColor;

  const submit = async () => {
    // Prevent payment if the user is not the owner
    if ($notOwner) {
      console.error('Only the owner can submit the payment');
      return;
    }

    isLoading = true;
    // We separate the calls, so every submit will work on its own try and catch blocks
    // In this case we can handle the errors separately
    // The signature should always happen before and regardless of the payment status
    try {
      if ($investor?.skip_terms_and_conditions) {
        await signWhenClickThroughEligible();
        dispatchSignedEvent();
      }
    } catch (error) {
      console.error(error.message);
    }

    try {
      await handlePayment();
    } catch (error) {
      console.error(error.message);
    }

    isLoading = false;
  };
</script>

<div>
  {#if $investor?.skip_terms_and_conditions}
    <RegulationDisclaimer />
    <Agreements buttonText={buttonName} />
  {/if}
  <OnlyOwnerAction
    let:disabled={disableBtn}
    parentDisabled={disabled}
    class="mt-8 mb-2"
  >
    <CatalystApp {brandColor}>
      <CatalystStyleOverwrite>
        <Button
          type="submit"
          id="pay-button"
          data-testid="button-pay-button"
          on:click={submit}
          class="w-full"
          label={buttonName}
          disabled={disableBtn || isLoading}
        />
      </CatalystStyleOverwrite>
    </CatalystApp>
  </OnlyOwnerAction>
</div>
