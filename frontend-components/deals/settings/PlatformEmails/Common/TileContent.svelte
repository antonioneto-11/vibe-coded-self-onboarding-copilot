<script lang="ts">
  import {Switch} from 'Catalyst/components/Switch';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {
    editorStateStore,
    dealDetailsStore as dealDetails,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import type {PlatformEmailSection} from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {platformEmailsStore} from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {cn} from 'Catalyst/cn';
  import {mergeTagsStore, PageableType} from 'Types/beefreeConfigStore';
  import {alerts} from 'Store/globalStore';
  import SendTestEmailModal from 'Components/deals/settings/PlatformEmails/Common/SendTestEmailModal.svelte';

  export let section: PlatformEmailSection;
  export let hasSwitch: boolean = true;
  export let hasActions: boolean = true;
  export let canEditPlatformEmails: boolean = false;

  let isChecked = section.platformEmail?.enabled;
  let showTestEmailModal: boolean = false;

  const handleOnChange = async ({target}): Promise<void> => {
    isChecked = target.checked;
    await platformEmailsStore.toggleState(
      isChecked,
      $dealDetails.id,
      section.platformEmail.kind
    );
    isChecked
      ? alerts.add('success', `${section.mainText} enabled`, true)
      : alerts.add('success', `${section.mainText} disabled`, true);
  };

  const handleEditAction = async (): Promise<void> => {
    await mergeTagsStore.load(
      PageableType.PLATFORM_EMAIL,
      section.platformEmail.kind
    );
    await editorStateStore.initializeEditor(
      section.platformEmail,
      section.mainText,
      {previewMode: false, hasEditAction: canEditPlatformEmails}
    );
  };

  const handlePreviewAction = async (): Promise<void> => {
    await mergeTagsStore.load(
      PageableType.PLATFORM_EMAIL,
      section.platformEmail.kind
    );
    await editorStateStore.initializeEditor(
      section.platformEmail,
      section.mainText,
      {previewMode: true, hasEditAction: false}
    );
  };

  const handleTestEmailAction = (): void => {
    showTestEmailModal = true;
  };
</script>

<div class="flex flex-col gap-2 rounded-lg p-2 group hover:bg-[#f2f4f7] w-full">
  <div class="flex gap-4 items-center w-full">
    {#if hasSwitch && canEditPlatformEmails}
      <Switch size="20dp" checked={isChecked} on:change={handleOnChange} />
    {/if}
    <div class="flex-1">
      <h4
        class={cn(
          isChecked
            ? 'text-[var(--palettes-slate-blue-700)]'
            : 'text-[var(--palettes-slate-blue-500)]',
          'font-medium'
        )}
      >
        {section?.mainText}
      </h4>
      <p class="text-[var(--palettes-slate-blue-500)] text-sm">
        {section?.subText}
      </p>
    </div>
    {#if hasActions && (isChecked || !canEditPlatformEmails)}
      <div
        class="tile-actions flex items-center gap-2 min-w-20 justify-end"
        data-testid="tile-actions"
      >
        {#if canEditPlatformEmails}
          <IconButton
            style="outlined"
            class="group-hover:flex hidden"
            size="sm"
            icon="send"
            data-testid="send-test-email-tile-action"
            on:click={handleTestEmailAction}
          />
        {/if}
        <IconButton
          style="outlined"
          class="group-hover:flex hidden"
          size="sm"
          icon="visibility"
          data-testid="preview-tile-action"
          on:click={handlePreviewAction}
        />
        {#if canEditPlatformEmails}
          <IconButton
            style="tonal"
            class="group-hover:flex hidden"
            size="sm"
            icon="edit"
            data-testid="edit-tile-action"
            on:click={handleEditAction}
          />
        {/if}
      </div>
    {/if}
  </div>
</div>

<SendTestEmailModal
  bind:open={showTestEmailModal}
  emailKind={section.platformEmail?.kind}
  emailTitle={section.mainText}
  dealId={$dealDetails.id}
/>
