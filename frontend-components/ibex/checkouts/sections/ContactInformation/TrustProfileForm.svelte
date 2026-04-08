<script lang="ts">
  import isMobile from 'is-mobile';

  import {
    duplicateProfileDetected,
    entity,
    invalidProfileId,
    unsupportedProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import {
    updateSmsMarketingConsent,
    collectSmsMarketingConsent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';

  import CatalystButton from 'Catalyst/components/Button/Button.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import Separator from 'Components/Common/Separator.svelte';
  import TrusteesForm from 'Components/ibex/checkouts/sections/ContactInformation/TrustProfile/TrusteesForm.svelte';
  import TrustForm from 'Components/ibex/checkouts/sections/ContactInformation/TrustProfile/TrustForm.svelte';
  import UnsupportedRegionRedirect from 'Components/ibex/checkouts/common/UnsupportedRegionRedirect.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  export let onFinish: () => void;

  let trustInformationValid: boolean = false;
  let trusteesValid: boolean = false;

  const buttonHandler = async () => {
    const isCompleted = await entity.createProfileAndUpdateStore();

    if ($collectSmsMarketingConsent) {
      await updateSmsMarketingConsent();
    }

    const moveToNextStep =
      isCompleted && !$unsupportedProfileId && !$invalidProfileId;

    if (moveToNextStep) {
      onFinish();
    }
  };

  $: disableContinueButton =
    !trustInformationValid || !trusteesValid || $duplicateProfileDetected;
  $: showMobileStyles = isMobile();
</script>

<div class="trust-profile-form mt-4" data-testid="trust-profile-form-container">
  <Separator />

  <TrustForm
    bind:valid={trustInformationValid}
    collectSmsMarketingConsent={$collectSmsMarketingConsent}
  />
  <TrusteesForm bind:valid={trusteesValid} />
  <LocalAlert marginTop="1.5rem" />
  <CatalystStyleOverwrite>
    <UnsupportedRegionRedirect>
      <CatalystButton
        slot="submit-button"
        label="Continue"
        class="w-full {showMobileStyles ? 'mt-8' : 'mt-4'} mb-2"
        id="trust-profile-submit"
        data-testid="trust-profile-submit"
        disabled={disableContinueButton}
        on:click={buttonHandler}
        type="submit"
      />
    </UnsupportedRegionRedirect>
  </CatalystStyleOverwrite>
</div>

<style lang="postcss">
  .trust-profile-form {
    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }
  }
</style>
