<script lang="ts">
  import EmailCadenceControl from 'Components/deals/settings/PlatformEmails/Common/EmailCadenceControl.svelte';
  import JourneyTile from 'Components/deals/settings/PlatformEmails/Journey/JourneyTile.svelte';
  import TileContent from 'Components/deals/settings/PlatformEmails/Common/TileContent.svelte';
  import {
    dealDetailsStore as dealDetails,
    type PlatformEmailSection,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';

  export let section: PlatformEmailSection;
  export let canEditPlatformEmails: boolean = false;

  $: showJourneyTile = section.platformEmail.mode === 'dynamic';
  $: showCadenceControl =
    $dealDetails.emailCommunicationJourneyEnabled &&
    section.platformEmail.supportsDynamicJourney;

  const handleChange = async (event: CustomEvent) => {
    const value = event.detail.value;
    await platformEmailsStore.toggleState(
      false,
      $dealDetails.id,
      section.platformEmail.kind,
      value
    );
  };
</script>

{#if showJourneyTile}
  <JourneyTile {section} {canEditPlatformEmails} />
{:else}
  <TileContent {section} {canEditPlatformEmails} />
{/if}

{#if showCadenceControl}
  <EmailCadenceControl
    value={section.platformEmail.mode}
    relatedJourneyKey={section.platformEmail.relatedJourneyKey}
    {canEditPlatformEmails}
    on:change={handleChange}
  />

  <div class="w-full border-t border-gray-200 mb-3" />
{/if}
