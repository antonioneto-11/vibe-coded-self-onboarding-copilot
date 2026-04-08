<script lang="ts">
  import type {SvelteComponent} from 'svelte';

  import {createTemplate} from 'Utility/deals/templates';
  import {alertStore} from 'Store/LocalAlertStore';

  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';
  import Editor from 'Components/deals/LandingPage/Editor.svelte';
  import EditorActions from 'Components/deals/LandingPage/Editor/Actions.svelte';
  import SaveAsNewTemplateModal from 'Components/Common/HtmlEditor/SaveAsNewTemplateModal.svelte';
  import SwitchTemplateModal from 'Components/Common/HtmlEditor/SwitchTemplateModal.svelte';
  import TemplatePicker from 'Components/deals/LandingPage/Common/TemplatePicker.svelte';

  export let hidden: boolean = true;
  export let invitationId: number;
  export let pageId: number;
  export let dealId: number;
  export let canPublish: boolean;
  export let onPublish: Function;
  export let onRequestToPublish: Function;
  export let companyId: number;

  let content: string;
  let initialContent: string;
  let editor: SvelteComponent;

  let switchTemplateModalOpen: boolean = false;
  let saveAsNewTemplateModalOpen: boolean = false;
  let saveAsNewTemplateLoading: boolean = false;
  let templateName: string;

  $: showTemplatePicker = !pageId;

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
    saveAsNewTemplateModalOpen = false;
  };

  const switchTemplate = () => {
    pageId = null;
    switchTemplateModalOpen = false;
  };

  const handleSaveTemplate = () => {
    editor.saveTemplate();
  };
</script>

<Drawer bind:hidden>
  <div class="actions" slot="header" data-testid="editor-drawer-content">
    {#if showTemplatePicker}
      <EditorWrapperHeader title="Templates" showDropdown={false}>
        <div slot="actions" />
      </EditorWrapperHeader>
    {:else}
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
          {onPublish}
          {onRequestToPublish}
          slot="actions"
        />
      </EditorWrapperHeader>
    {/if}
  </div>

  {#if showTemplatePicker}
    <div class="p-4">
      <TemplatePicker {companyId} {invitationId} bind:pageId />
    </div>
  {:else}
    <Editor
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
  {/if}
</Drawer>

<style lang="scss">
  .actions {
    margin-right: 0.5rem;
  }
</style>
