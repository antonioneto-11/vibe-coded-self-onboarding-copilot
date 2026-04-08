<script lang="ts">
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Agreements from 'Components/ibex/checkouts/sections/Payment/Agreements.svelte';
  import {
    investor,
    deal,
    signWhenClickThroughEligible,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    checkoutStateStore,
    fetchSummaryUrl,
  } from 'Store/ibex/checkouts/checkoutStateStore';
  import {resubmitAgreement} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {alerts} from 'Store/globalStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import waitForAml from 'Utility/checkoutFlow/documentUpload/waitForAml';
  import OnlyOwnerAction from 'Components/ibex/checkouts/common/OnlyOwnerAction.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import RegulationDisclaimer from 'Components/ibex/checkouts/common/RegulationDisclaimer.svelte';
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';

  export let id: string;
  export let opened: boolean;
  export let onFinish: Function;
  export let openSection: Function;
  export let scrollToSection: Function;

  let isLoading: boolean = false;

  const freeSharesDeal = $deal?.free_shares_deal;
  const buttonText = 'Agree & Continue';
  const onClick = async () => {
    isLoading = true;
    // waitForAml overwrites this
    const isAgreementReset = $investor.is_agreement_reset;

    try {
      if (isAgreementReset) {
        await resubmitAgreement();
      } else {
        await signWhenClickThroughEligible();
      }

      if (await waitForAml()) {
        onFinish();
      } else if (isAgreementReset) {
        onFinish();

        window.location.href = await fetchSummaryUrl($deal.id, $investor.id);
      } else {
        checkoutStateStore.set({
          isComplete: true,
          thankYouPageKind: ThankYouPageKind.PULL_PAYMENT_METHOD,
        });
      }
    } catch (error) {
      console.error(error);
      alerts.add('danger', error.message, true, true);
    }

    isLoading = false;
  };
</script>

<div data-testid="agreement-resubmission-container" {id}>
  {#if opened}
    <SlideWrapper on:introend={() => scrollToSection()}>
      <div>
        {#if freeSharesDeal}
          <RegulationDisclaimer />
        {/if}
        <Agreements {buttonText} />
        <OnlyOwnerAction let:disabled={disableBtn} parentDisabled={isLoading}>
          <Button
            type="submit"
            on:click={onClick}
            class={freeSharesDeal
              ? 'free-shares-button'
              : 'btn btn-primary btn-lg btn-block submit-button'}
            id="agree-and-continue-button"
            label={buttonText}
            disabled={disableBtn}
            {isLoading}
          />
        </OnlyOwnerAction>
      </div>
    </SlideWrapper>
  {:else}
    <SlideWrapper>
      <div use:accessibilityClick={() => openSection()} />
    </SlideWrapper>
  {/if}
</div>

<style lang="postcss">
  button {
    background-color: var(--primary);
    border-radius: 4px;
    border: 0;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: #ffffff;
    cursor: pointer;
    font-size: 1rem; /* 16px */
    font-weight: 500;
    line-height: 1.5; /* 24px / 16px */
    padding: 0.625rem; /* 10px */
    width: 100%;

    &:hover {
      filter: contrast(70%) brightness(125%);
    }
  }
</style>
