<script lang="ts">
  import {onMount} from 'svelte';
  import type {SvelteComponent} from 'svelte';

  import {navLinksStore} from 'Store/navLinksStore';
  import {createTemplate} from 'Utility/deals/templates';
  import {alertStore} from 'Store/LocalAlertStore';

  import {
    LandingPageStepName,
    SectionName,
    launchChecklistStore,
    LandingPageStepTarget,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';

  import Editor from 'Components/deals/LandingPage/Editor.svelte';
  import EditorActions from 'Components/deals/LandingPage/Editor/Actions.svelte';
  import type {DealKind} from 'Types/deals/deals';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';
  import SaveAsNewTemplateModal from 'Components/Common/HtmlEditor/SaveAsNewTemplateModal.svelte';
  import SwitchTemplateModal from 'Components/Common/HtmlEditor/SwitchTemplateModal.svelte';

  export let invitationId: number;
  export let pageId: number;
  export let canPublish: boolean;
  export let goToStage: Function;
  export let dealKind: DealKind;
  export let dealId: number;

  let mounting = true;
  let content: string;
  let initialContent: string;
  let editor: SvelteComponent;

  let switchTemplateModalOpen: boolean = false;
  let saveAsNewTemplateModalOpen: boolean = false;
  let saveAsNewTemplateLoading: boolean = false;
  let templateName: string;

  const onSave = async () => {
    launchChecklistStore.updateProgress(
      SectionName.LANDING_PAGE,
      LandingPageStepName.CUSTOMIZE_YOUR_PAGE,
      true
    );

    await navLinksStore.fetchNavLinks();
  };

  const saveAsNewTemplate = async (event: CustomEvent) => {
    if (saveAsNewTemplateLoading) return;

    const {jsonFile, htmlFile} = event.detail;

    saveAsNewTemplateLoading = true;
    if (await createTemplate(dealId, templateName, jsonFile, htmlFile, 'shw')) {
      saveAsNewTemplateModalOpen = false;
      alertStore.setAlert({
        type: 'success',
        message: 'Template saved successfully',
      });
    }
    templateName = '';
    saveAsNewTemplateLoading = false;
  };

  const handleSaveTemplate = () => {
    editor.saveTemplate();
  };

  const switchTemplate = () => {
    pageId = null;
    goToStage(LandingPageStepTarget.CHOOSE_TEMPLATE);
  };

  onMount(() => {
    if (!pageId) {
      goToStage(LandingPageStepTarget.CHOOSE_TEMPLATE);
    }

    mounting = false;
  });
</script>

{#if !mounting}
  <div class="customize-page-stage" data-testid="customize-page-stage">
    <div class="actions">
      <EditorWrapperHeader
        title="Landing page"
        on:switchTemplate={() => (switchTemplateModalOpen = true)}
        on:saveAsNewTemplate={() => (saveAsNewTemplateModalOpen = true)}
      >
        <EditorActions
          {invitationId}
          {canPublish}
          bind:content
          bind:initialContent
          {onSave}
          slot="actions"
        />
      </EditorWrapperHeader>
    </div>

    <Editor
      {dealKind}
      {invitationId}
      {pageId}
      bind:content
      bind:initialContent
      bind:editor
      on:savetemplate={saveAsNewTemplate}
    />
    <SaveAsNewTemplateModal
      bind:open={saveAsNewTemplateModalOpen}
      bind:templateName
      on:save={handleSaveTemplate}
      isLoading={saveAsNewTemplateLoading}
    />
    <SwitchTemplateModal
      bind:open={switchTemplateModalOpen}
      on:submit={switchTemplate}
    />
  </div>
{/if}

<style lang="scss">
  .customize-page-stage {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-x: auto;
    margin: 0 1rem;
  }

  .actions {
    margin: 1rem 0;
  }
</style>
