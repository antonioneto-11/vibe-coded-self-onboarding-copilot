<script lang="ts">
  import {onMount} from 'svelte';
  import JourneyWorkflow from 'Catalyst/components/JourneyWorkflow/JourneyWorkflow.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {
    journeySettingsStore,
    loadJourneySettings,
  } from 'Store/deals/settings/PlatformEmails/journeySettingsStore';
  import {
    editorStateStore,
    dealDetailsStore as dealDetails,
    platformEmailsStore,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {mergeTagsStore, PageableType} from 'Types/beefreeConfigStore';
  import type {JourneyStep} from 'Types/deals/settings/PlatformEmails/JourneySettingsType';

  export let canEditPlatformEmails: boolean = false;

  onMount(async () => {
    alertStore.setAlert({
      type: 'info',
      message: 'At the moment, only emails can be edited and not the journey.',
    });

    if ($editorStateStore.journeyKey) {
      await loadJourneySettings($dealDetails.id, $editorStateStore.journeyKey);
    }
  });

  $: workflowData = $journeySettingsStore.steps;

  const openNodeInEditor = async (
    node: JourneyStep,
    mode: 'edit' | 'preview'
  ): Promise<void> => {
    const journeyKey = $editorStateStore.journeyKey;
    const journeyTitle = $editorStateStore.title;
    const isPreview = mode === 'preview';

    if (!node.platformEmailKind) {
      alertStore.setError(
        new Error(
          `Cannot ${mode} node: platformEmailKind is missing for node ${node.title}`
        )
      );

      return;
    }

    await mergeTagsStore.load(
      PageableType.PLATFORM_EMAIL,
      node.platformEmailKind
    );

    await editorStateStore.initializeEditor(
      $platformEmailsStore[node.platformEmailKind].platformEmail,
      node.title,
      {
        previewMode: isPreview,
        hasEditAction: isPreview ? false : canEditPlatformEmails,
      }
    );

    if (!$editorStateStore.journeyKey) {
      const reopenJourneyEditor = () => {
        editorStateStore.openJourneyEditor(
          journeyKey,
          journeyTitle,
          isPreview ? false : canEditPlatformEmails
        );
      };

      editorStateStore.update(state => ({
        ...state,
        onReset: reopenJourneyEditor,
      }));
    }
  };

  const handleEditNode = (node: JourneyStep) => openNodeInEditor(node, 'edit');
  const handlePreviewNode = (node: JourneyStep) =>
    openNodeInEditor(node, 'preview');
</script>

<div class="p-4 bg-[#F5F5F4]">
  <JourneyWorkflow
    {workflowData}
    showInfiniteLoop={true}
    onEditNode={handleEditNode}
    onPreviewNode={handlePreviewNode}
    isEditable={canEditPlatformEmails && $editorStateStore.hasEditAction}
  />
</div>
