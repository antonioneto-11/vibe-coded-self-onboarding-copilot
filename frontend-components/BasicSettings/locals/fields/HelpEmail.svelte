<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from 'Components/AgreementTab/OfferingOverview/locals/AgreementField.svelte';
</script>

<AgreementField
  id="help-email"
  bind:value={$offeringDetailsStore.help_email}
  data-testid="help-email"
  description="This helps investors to get in touch with you"
  label="Help email"
  placeholder="help@website.com"
/>
