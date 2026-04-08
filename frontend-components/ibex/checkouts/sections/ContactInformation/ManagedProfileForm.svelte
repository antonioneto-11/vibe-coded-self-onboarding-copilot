<script lang="ts">
  import isMobile from 'is-mobile';
  import {loading} from 'Store/loadingStore';

  import type {Provider} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';

  import {
    updateSmsMarketingConsent,
    collectSmsMarketingConsent,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    entity,
    invalidProfileId,
    unsupportedProfileId,
  } from 'Store/ibex/checkouts/profileStore';

  import {findExistingProvider} from 'Utility/checkoutFlow/contactInformation/managedProfile/providerList';

  import CatalystButton from 'Catalyst/components/Button/Button.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';
  import ProviderForm from 'Components/ibex/checkouts/sections/ContactInformation/ManagedProfile/ProviderForm.svelte';
  import Separator from 'Components/Common/Separator.svelte';
  import UnsupportedRegionRedirect from 'Components/ibex/checkouts/common/UnsupportedRegionRedirect.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  export let onFinish: () => void;

  let disabled = false;
  let formContainer: HTMLDivElement;
  let beneficiaryValid = false;
  let providerValid = false;
  let selectedProvider: Provider = findExistingProvider();

  $: ({beneficiary} = $entity);
  $: continueDisabled = !beneficiaryValid || !providerValid || $loading;
  $: disabled = !selectedProvider;
  $: showMobileStyles = isMobile();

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
</script>

<div
  class="managed-profile-form mt-2"
  data-testid="managed-profile-form-container"
  bind:this={formContainer}
>
  <!-- This key is used to force a re-render of the component when the disabled state changes.
    Otherwise it does not work inside catalystApp when selectedProvider changes -->
  {#key disabled}
    <ProviderForm bind:valid={providerValid} bind:selectedProvider />
    <Separator />
    <ContactInformationForm
      id="beneficiary"
      namePrefix="beneficiary."
      entityStore={beneficiary}
      displayName="Individual Information"
      bind:valid={beneficiaryValid}
      {disabled}
      collectSmsMarketingConsent={$collectSmsMarketingConsent}
    />

    <LocalAlert marginTop="1.5rem" marginBottom="1.25rem" />

    <CatalystStyleOverwrite>
      <UnsupportedRegionRedirect>
        <CatalystButton
          slot="submit-button"
          label="Continue"
          class="w-full {showMobileStyles ? 'mt-2' : 'mt-1'} mb-2"
          id="managed-profile-submit"
          disabled={continueDisabled}
          on:click={buttonHandler}
          type="submit"
          data-testid="managed-profile-submit-button"
        />
      </UnsupportedRegionRedirect>
    </CatalystStyleOverwrite>
  {/key}
</div>

<style lang="postcss">
  .managed-profile-form {
    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }

    & :global(.input-title) {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #344054;
    }
  }
</style>
