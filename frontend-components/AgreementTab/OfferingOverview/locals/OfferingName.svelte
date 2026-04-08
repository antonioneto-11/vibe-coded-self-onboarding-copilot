<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import AgreementField from 'Components/AgreementTab/OfferingOverview/locals/AgreementField.svelte';
  import {onMount} from 'svelte';

  let prevOfferingName = $offeringDetailsStore.title;

  onMount(() => {
    prevOfferingName = $offeringDetailsStore.title;
  });
</script>

<AgreementField
  label="Offering name"
  bind:value={$offeringDetailsStore.title}
  data-testid="agreement-offering-name"
  id="offering-name"
  on:blur={() => {
    $offeringDetailsStore.title ||= prevOfferingName;
  }}
/>
