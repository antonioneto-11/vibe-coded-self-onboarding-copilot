<script lang="ts">
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {entityMemberSchema} from 'Utility/validations/schemas';

  import ContactInformationForm from 'Components/ibex/checkouts/sections/ContactInformation/Common/ContactInformationForm.svelte';

  export let valid: boolean = false;
  const namePrefix: string = 'jointHolder.';

  $: ({jointHolder} = $entity);
  const schema = entityMemberSchema.omit(['phoneNumber']);
</script>

<ContactInformationForm
  id="joint-holder-form"
  {namePrefix}
  {schema}
  entityStore={jointHolder}
  displayName="Secondary contact information"
  bind:valid
  includePhoneNumber={false}
  includeEntityTitle={false}
/>
