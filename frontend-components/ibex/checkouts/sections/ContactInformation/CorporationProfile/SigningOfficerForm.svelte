<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';
  import {signingOfficerValidationSchema} from 'Utility/validations/schemas';

  export let valid: boolean = false;
  const namePrefix: string = 'signingOfficer.';

  $: ({signingOfficer} = $entity);
</script>

<ContactInformationForm
  id="signing-officer-form"
  {namePrefix}
  schema={signingOfficerValidationSchema}
  entityStore={signingOfficer}
  displayName="Signing Officer"
  includeEntityTitle
  bind:valid
/>
