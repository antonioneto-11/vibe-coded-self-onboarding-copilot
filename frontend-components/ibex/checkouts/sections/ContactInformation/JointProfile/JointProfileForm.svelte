<script lang="ts">
  import {
    duplicateProfileDetected,
    entity,
  } from 'Store/ibex/checkouts/profileStore';

  import {blockedInternational} from 'Utility/commons/countries/codes';

  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import JointHolder from 'Components/ibex/checkouts/sections/ContactInformation/JointProfile/JointHolder.svelte';
  import PrimaryHolder from 'Components/ibex/checkouts/sections/ContactInformation/JointProfile/PrimaryHolder.svelte';
  import Separator from 'Components/Common/Separator.svelte';
  import UnsupportedRegionRedirect from 'Components/ibex/checkouts/common/UnsupportedRegionRedirect.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';

  export let collectSmsMarketingConsent: boolean = false;

  let isPrimaryValid = false;
  let isSecondaryValid = false;

  $: jointHolder = $entity.jointHolder;
  $: isSecondaryCountryBlocked = blockedInternational(
    $jointHolder?.countryCode ?? ''
  );

  $: disableContinueButton =
    !isPrimaryValid ||
    !isSecondaryValid ||
    $duplicateProfileDetected ||
    isSecondaryCountryBlocked;
</script>

<div>
  <Separator />
  <PrimaryHolder bind:valid={isPrimaryValid} {collectSmsMarketingConsent} />
  <Separator />
  <JointHolder bind:valid={isSecondaryValid} />
  <LocalAlert marginTop="1.5rem" marginBottom="1rem" />
  <CatalystStyleOverwrite>
    <UnsupportedRegionRedirect>
      <Button
        slot="submit-button"
        label="Continue"
        class="w-full mt-2 mb-2"
        id="joint-profile-submit"
        data-testid="joint-profile-submit"
        disabled={disableContinueButton}
        type="submit"
        on:click
      />
    </UnsupportedRegionRedirect>
  </CatalystStyleOverwrite>
</div>
