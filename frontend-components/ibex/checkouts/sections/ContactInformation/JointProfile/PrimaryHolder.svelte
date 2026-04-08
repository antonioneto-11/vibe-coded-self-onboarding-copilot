<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';

  export let valid: boolean = false;
  export let collectSmsMarketingConsent: boolean = false;
  const namePrefix: string = 'primaryHolder.';
</script>

<ContactInformationForm
  id="primary-holder-form"
  {namePrefix}
  entityStore={entity}
  displayName="Primary contact information"
  bind:valid
  {collectSmsMarketingConsent}
/>
