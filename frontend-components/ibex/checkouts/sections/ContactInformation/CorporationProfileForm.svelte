<script lang="ts">
  import isMobile from 'is-mobile';
  import BeneficialOwnersForm from 'Components/ibex/checkouts/sections/ContactInformation/CorporationProfile/BeneficialOwnersForm.svelte';
  import CatalystButton from 'Catalyst/components/Button/Button.svelte';
  import CorporationForm from 'Components/ibex/checkouts/sections/ContactInformation/CorporationProfile/CorporationForm.svelte';
  import Separator from 'Components/Common/Separator.svelte';
  import SigningOfficerForm from 'Components/ibex/checkouts/sections/ContactInformation/CorporationProfile/SigningOfficerForm.svelte';
  import UnsupportedRegionRedirect from 'Components/ibex/checkouts/common/UnsupportedRegionRedirect.svelte';
  import {
    duplicateProfileDetected,
    entity,
    invalidProfileId,
    unsupportedProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import {
    updateSmsMarketingConsent,
    collectSmsMarketingConsent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';

  export let onFinish: () => void;

  let beneficialOwnersValid = false;
  let corpInformationValid = false;
  let signingOfficerValid = false;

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
    !corpInformationValid ||
    !signingOfficerValid ||
    !beneficialOwnersValid ||
    $duplicateProfileDetected;
  $: showMobileStyles = isMobile();
</script>

<div
  class="corporation-profile-form mt-4"
  data-testid="corporation-profile-form-container"
>
  <Separator />

  <CorporationForm
    bind:valid={corpInformationValid}
    collectSmsMarketingConsent={$collectSmsMarketingConsent}
  />
  <Separator />
  <SigningOfficerForm bind:valid={signingOfficerValid} />
  <BeneficialOwnersForm bind:valid={beneficialOwnersValid} />
  <LocalAlert marginTop="1.5rem" />
  <CatalystStyleOverwrite>
    <UnsupportedRegionRedirect>
      <CatalystButton
        slot="submit-button"
        label="Continue"
        class="w-full {showMobileStyles ? 'mt-8' : 'mt-4'} mb-2"
        id="corporation-profile-submit"
        data-testid="corporation-profile-submit"
        disabled={disableContinueButton}
        on:click={buttonHandler}
        type="submit"
      />
    </UnsupportedRegionRedirect>
  </CatalystStyleOverwrite>
</div>

<style lang="postcss">
  .corporation-profile-form {
    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }
  }
</style>
