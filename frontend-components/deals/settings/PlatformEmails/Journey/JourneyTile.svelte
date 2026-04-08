<script lang="ts">
  import ConfirmationModal from 'Components/deals/settings/PlatformEmails/Journey/ConfirmationModal.svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import Switch from 'Catalyst/components/Switch/Switch.svelte';
  import {
    dealDetailsStore as dealDetails,
    editorStateStore,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import type {PlatformEmailSection} from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {getJourneyModalConfigs} from 'Store/deals/settings/PlatformEmails/journeySettingsStore';

  export let journeyTitle: string = 'Funnel start journey';
  export let section: PlatformEmailSection;
  export let canEditPlatformEmails: boolean = false;

  let isChecked = section.platformEmail.enabled;
  let lastSyncedValue = section.platformEmail.enabled;
  let showConfirmationModal = false;
  let pendingState: boolean | null = null;

  $: modalConfig =
    getJourneyModalConfigs(journeyTitle)[pendingState ? 'ON' : 'OFF'];
  $: storeValue = section.platformEmail.enabled;
  $: if (storeValue !== lastSyncedValue) {
    lastSyncedValue = storeValue;
    isChecked = storeValue;
  }

  $: titleClass = isChecked
    ? 'text-[var(--palettes-slate-blue-700)] font-medium'
    : 'text-[var(--palettes-slate-blue-500)] font-medium';

  const openEditor = (): void => {
    editorStateStore.openJourneyEditor(
      section.platformEmail.relatedJourneyKey,
      journeyTitle,
      true
    );
  };

  const openViewer = (): void => {
    editorStateStore.openJourneyEditor(
      section.platformEmail.relatedJourneyKey,
      journeyTitle,
      false
    );
  };

  const handleToggleChange = (): void => {
    const stateChanged = isChecked !== lastSyncedValue;
    if (stateChanged) {
      pendingState = isChecked;
      showConfirmationModal = true;
    }
  };

  const cancelToggle = (): void => {
    isChecked = lastSyncedValue;
    closeModal();
  };

  const closeModal = (): void => {
    showConfirmationModal = false;
    pendingState = null;
  };

  const confirmToggle = async (): Promise<void> => {
    if (pendingState === null) return;

    // Capture before await since cancelToggle can set pendingState = null
    const targetState = pendingState;

    await platformEmailsStore.toggleState(
      targetState,
      $dealDetails.id,
      section.platformEmail.kind,
      'dynamic'
    );

    const wasSuccessful =
      $platformEmailsStore[section.platformEmail.kind]?.platformEmail
        ?.enabled === targetState;

    if (wasSuccessful) {
      lastSyncedValue = pendingState;
      isChecked = pendingState;
    } else {
      isChecked = lastSyncedValue;
    }

    closeModal();
  };
</script>

<div
  class="flex justify-between rounded-lg p-2 group hover:bg-[#f2f4f7]"
  data-testid="journey-tile"
>
  <div class="flex gap-4 items-center w-full">
    {#if canEditPlatformEmails}
      <Switch
        size="20dp"
        bind:checked={isChecked}
        on:change={handleToggleChange}
      />
    {/if}
    <div class="flex-1">
      <h4 class={titleClass}>
        {journeyTitle}
      </h4>
      <p class="text-[var(--palettes-slate-blue-500)] text-sm">
        When the investor has just started the investment process.
      </p>
      <p class="text-[var(--palettes-slate-blue-425)] text-xs">
        Preset email cadence
      </p>
    </div>
    <div
      class="tile-actions flex items-center gap-2 min-w-20 justify-end"
      data-testid="journey-tile-actions"
    >
      <IconButton
        style="outlined"
        class="group-hover:flex hidden"
        size="sm"
        icon="visibility"
        data-testid="preview-journey-tile-action"
        on:click={openViewer}
      />
      {#if canEditPlatformEmails}
        <IconButton
          style="tonal"
          class="group-hover:flex hidden"
          size="sm"
          icon="edit"
          data-testid="edit-journey-tile-action"
          on:click={openEditor}
        />
      {/if}
    </div>
  </div>
</div>

<ConfirmationModal
  bind:open={showConfirmationModal}
  onClose={cancelToggle}
  onConfirm={confirmToggle}
  title={modalConfig.title}
  message={modalConfig.message}
  textBody={modalConfig.textBody}
  confirmButtonLabel={modalConfig.confirmButtonLabel}
  testId={modalConfig.testId}
/>
