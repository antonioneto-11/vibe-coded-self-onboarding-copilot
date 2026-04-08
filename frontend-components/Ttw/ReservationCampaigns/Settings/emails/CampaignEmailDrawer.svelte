<script lang="ts">
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import EditorWrapperContent from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import type {SvelteComponent} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {saveCampaignEmailPage} from 'Utility/ttw/campaignUtility';
  import {createTtwEmailTemplate} from 'Utility/companies/templates';
  import {createBlankPage, createPageFromTemplate} from 'Utility/pageUtility';
  import SaveTemplateModal from 'Components/Ttw/ReservationCampaigns/Settings/SaveTemplateModal.svelte';
  import EditorHeader from 'Components/Ttw/ReservationCampaigns/EditorHeader.svelte';
  import EditorTemplateCatalog from 'Components/Ttw/ReservationCampaigns/EditorTemplateCatalog.svelte';

  export let campaignEmailId: number = null;
  export let hidden: boolean = true;
  export let loading: boolean = true;
  export let title: string = '';
  export let emailType: string = '';
  export let defaultSubject: string = '';
  export let htmlContent: string = '';
  export let content: string = '{}';

  let saveLoading: boolean = false;
  let editor: SvelteComponent;
  let emailSubject =
    $currentCampaign?.emails?.find(email => email.kind === emailType)
      ?.subject || defaultSubject;

  let editMode: boolean = true;
  let templatePreview: boolean = false;
  let previewedTemplate;

  let saveTemplateModalOpen: boolean = false;
  let templateName: string = '';

  // To be defined
  const editorUid: string = `campaign-${$currentCampaign.id}`;

  const handleClickSave = (): void => {
    saveLoading = true;
    editor.saveTemplate();
  };

  const handleEmailAction = async (event: CustomEvent) => {
    if (saveTemplateModalOpen) {
      const emailContent = event.detail;
      await createTtwEmailTemplate(
        $currentCampaign.id,
        templateName,
        emailContent.htmlFile,
        emailContent.jsonFile
      );
      await handleUpdateEmailPage(event, true);
      saveTemplateModalOpen = false;
      saveLoading = false;
    } else {
      loading = true;
      await handleUpdateEmailPage(event, false);
    }
  };

  const handleUpdateEmailPage = async (
    event: CustomEvent,
    persist: boolean
  ): Promise<void> => {
    const emailContent = event.detail;

    if (emailSubject) {
      const updatedPage = await saveCampaignEmailPage(
        campaignEmailId,
        emailType,
        emailSubject,
        emailContent,
        'preview'
      );

      htmlContent = updatedPage.htmlContent;
      content = updatedPage.jsonContent;
    }

    saveLoading = false;

    if (!persist) {
      hidden = true;
    }
  };

  const selectCatalogTemplate = async (event: CustomEvent): Promise<void> => {
    loading = true;
    const templateId = event.detail.id.toString();

    if (templateId) {
      const {jsonContent, htmlContent: html} = await createPageFromTemplate(
        'TtwCampaign::Email',
        campaignEmailId,
        templateId
      );
      content = jsonContent;
      htmlContent = html;
    } else {
      const {htmlContent: html} = await createBlankPage(
        'TtwCampaign::Email',
        campaignEmailId
      );
      content = '{}';
      htmlContent = html;
    }
    templatePreview = false;
    editMode = true;
  };

  const handleSaveTemplate = (event: CustomEvent): void => {
    saveLoading = true;
    templateName = event.detail.templateName;

    editor.saveTemplate();
  };

  $: if (!editMode) {
    templateName = '';
  }

  $: if (hidden) {
    editMode = true;
    templatePreview = false;
  }
</script>

<div data-testid="campaign-email-drawer">
  <Drawer bind:hidden on:close>
    <div slot="header">
      <div class="drawer-header">
        <EditorHeader
          {title}
          bind:saveTemplateModalOpen
          bind:editMode
          bind:templatePreview
          bind:editorLoading={loading}
          {previewedTemplate}
          on:select={selectCatalogTemplate}
          allowSaveTemplate
        />
        {#if editMode}
          <Button
            label="Save"
            size="md"
            style="filled"
            data-testid="editor-header-save-button"
            disabled={loading || saveLoading || !emailSubject}
            on:click={handleClickSave}
          />
        {/if}
      </div>
    </div>
    {#if editMode}
      <EditorWrapperContent
        bind:editor
        emailEditorUid={editorUid}
        formId="editor-form"
        bind:subject={emailSubject}
        bind:content
        on:loaded={() => (loading = false)}
        on:savetemplate={handleEmailAction}
        showSubjectLine
        editorType={EditorTypes.EMAIL}
      />
    {:else}
      <EditorTemplateCatalog
        type="ttw_email"
        bind:templatePreview
        bind:previewedTemplate
        on:selectClick={selectCatalogTemplate}
      />
    {/if}
    <SaveTemplateModal
      bind:templateName
      bind:open={saveTemplateModalOpen}
      loading={saveLoading}
      on:savetemplate={handleSaveTemplate}
    />
  </Drawer>
</div>

<style lang="scss">
  .drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
