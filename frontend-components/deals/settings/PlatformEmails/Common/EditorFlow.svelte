<script lang="ts">
  import type {SvelteComponent} from 'svelte';
  import {
    editorStateStore,
    dealDetailsStore as dealDetails,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {Drawer} from 'Catalyst/components/Drawer';
  import {getTemplateList} from 'Utility/platformEmails/templates';
  import {createTemplate} from 'Utility/deals/templates';
  import EditorWrapperHeader from 'Components/Common/HtmlEditor/EditorWrapperHeader.svelte';
  import EditorWrapperContent from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import JourneyEditorHeader from 'Components/deals/settings/PlatformEmails/Journey/JourneyEditorHeader.svelte';
  import JourneyEditorContent from 'Components/deals/settings/PlatformEmails/Journey/JourneyEditorContent.svelte';
  import SaveAsNewTemplateModal from 'Components/Common/HtmlEditor/SaveAsNewTemplateModal.svelte';
  import SwitchTemplateModal from 'Components/Common/HtmlEditor/SwitchTemplateModal.svelte';
  import TemplateWrapper from 'Components/Common/TemplateList/TemplateWrapper.svelte';
  import {createPageFromTemplate} from 'Utility/pageUtility';
  import {getPageTemplateContent} from 'Utility/companies/templates';
  import {mergeTagsStore, PageableType} from 'Types/beefreeConfigStore';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import TemplateHeader from 'Components/Common/TemplateList/TemplateHeader.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {isEmptyContent} from 'Types/beefreeConfigStore';

  export let companyId: number;
  export let canEditPlatformEmails: boolean = false;

  let loaded: boolean = false;
  let saveAsNewTemplateModalOpen: boolean = false;
  let switchTemplateModalOpen: boolean = false;
  let saveAsNewTemplateLoading: boolean = false;
  let editor: SvelteComponent;
  let savingAsNewTemplate: boolean = false;
  let templateName: string;
  let templatePreview: boolean = false;
  let templateHtmlContent: string;
  let templateId: string;

  // Check for changes whenever subject or content actually changes
  $: {
    // This reactive block runs when these specific values change
    $editorStateStore.platformEmail?.subject;
    $editorStateStore.jsonContent;
    // Call checkForChanges to update hasUnsavedChanges flag
    if ($editorStateStore.open && $editorStateStore.platformEmail) {
      editorStateStore.checkForChanges();
    }
  }

  const handleClose = () => {
    editorStateStore.reset();
    templatePreview = false;
    mergeTagsStore.update(() => []);
  };

  const handleSaveAsNewTemplate = () => {
    saveAsNewTemplateModalOpen = true;
  };

  const handleSwitchTemplate = () => {
    switchTemplateModalOpen = true;
  };

  const handleOnSelect = async ({detail}) => {
    await mergeTagsStore.load(
      PageableType.PLATFORM_EMAIL,
      $editorStateStore.platformEmail.kind
    );
    if (detail.id) {
      const result = await createPageFromTemplate(
        'PlatformEmail',
        $editorStateStore.platformEmail.id,
        detail.id
      );

      editorStateStore.update(state => {
        return {
          ...state,
          jsonContent: result.jsonContent,
          htmlContent: result.htmlContent,
        };
      });
      if (!$editorStateStore.hasEditAction) {
        handleClose();
      }
    } else {
      editorStateStore.update(state => {
        return {
          ...state,
          jsonContent: '{}',
          htmlContent: '',
        };
      });
    }
    templatePreview = false;
  };

  const handleOnPreview = async ({detail}) => {
    const {htmlContent} = await getPageTemplateContent(companyId, detail.id);
    templateHtmlContent = htmlContent;
    templateId = detail.id;
    templatePreview = true;
  };

  const handleExitTemplatePreview = async () => {
    templatePreview = false;
  };

  const save = async () => {
    savingAsNewTemplate = false;
    editor.saveTemplate();
  };

  const setAlert = (message: string) => {
    alertStore.setAlert({
      type: 'danger',
      message,
    });
  };

  export const validateContent = () => {
    if (!validSave) {
      setAlert('Content and subject are required');
      return false;
    }
    return true;
  };

  $: validSave =
    $editorStateStore.platformEmail?.subject &&
    !$isEmptyContent &&
    $editorStateStore.hasUnsavedChanges;

  export const handleSave = async (event: CustomEvent) => {
    const {jsonFile, htmlFile} = event.detail;

    if (validateContent()) {
      editorStateStore.update(state => {
        return {
          ...state,
          jsonContent: jsonFile,
          htmlContent: htmlFile,
        };
      });
      await editorStateStore.save();
    }
  };

  export const saveAsNewTemplate = async (event: CustomEvent) => {
    if (saveAsNewTemplateLoading) return;
    const {jsonFile, htmlFile} = event.detail;
    saveAsNewTemplateLoading = true;
    if (
      await createTemplate(
        $dealDetails.id,
        templateName,
        jsonFile,
        htmlFile,
        'email'
      )
    ) {
      saveAsNewTemplateModalOpen = false;
    }
    templateName = '';
    saveAsNewTemplateLoading = false;
  };

  const handleSaveTemplate = () => {
    savingAsNewTemplate = true;
    editor.saveTemplate();
  };

  const handleExitPreviewMode = (): void => {
    if ($editorStateStore.isDefaultTemplate && !$editorStateStore.jsonContent) {
      editorStateStore.openTemplateSelection();
    }
  };

  const removeJsonContent = () => {
    editorStateStore.update(state => {
      return {
        ...state,
        jsonContent: null,
      };
    });
    switchTemplateModalOpen = false;
  };
</script>

<Drawer hidden={!$editorStateStore.open} on:close={handleClose}>
  <div slot="header" class="mr-2">
    {#if $editorStateStore.jsonContent}
      <EditorWrapperHeader
        title={$editorStateStore.title}
        hasEditAction={$editorStateStore.hasEditAction}
        on:save={save}
        bind:previewMode={$editorStateStore.previewMode}
        {loaded}
        on:switchTemplate={handleSwitchTemplate}
        on:saveAsNewTemplate={handleSaveAsNewTemplate}
        {validSave}
      />
    {:else if $editorStateStore.journeyKey}
      <JourneyEditorHeader title={$editorStateStore.title} />
    {:else}
      <TemplateHeader
        {templateId}
        {templatePreview}
        on:back={handleExitTemplatePreview}
        on:select={handleOnSelect}
      />
    {/if}
  </div>

  {#if $editorStateStore.jsonContent}
    {#if $editorStateStore.hasEditAction}
      <EditorWrapperContent
        bind:editor
        emailEditorUid={`company-${companyId}`}
        bind:content={$editorStateStore.jsonContent}
        showSubjectLine={true}
        bind:subject={$editorStateStore.platformEmail.subject}
        formId="platform-email-editor"
        bind:previewMode={$editorStateStore.previewMode}
        on:loaded={() => {
          loaded = true;
        }}
        on:start={() => {
          loaded = false;
        }}
        on:exitPreviewMode={handleExitPreviewMode}
        on:savetemplate={savingAsNewTemplate ? saveAsNewTemplate : handleSave}
        editorType={EditorTypes.EMAIL}
      />
    {:else}
      <HtmlPreviewer
        htmlContent={$editorStateStore.htmlContent}
        renderMode="preview"
        showPreviewHeader={true}
      />
    {/if}
    <SaveAsNewTemplateModal
      bind:open={saveAsNewTemplateModalOpen}
      bind:templateName
      on:save={handleSaveTemplate}
      isLoading={saveAsNewTemplateLoading}
    />
    <SwitchTemplateModal
      bind:open={switchTemplateModalOpen}
      on:submit={removeJsonContent}
    />
  {:else if $editorStateStore.journeyKey}
    <JourneyEditorContent {canEditPlatformEmails} />
  {:else}
    {#await getTemplateList(companyId) then list}
      {#if !templatePreview}
        <div class="p-4">
          <TemplateWrapper
            items={list}
            hasEditAction={$editorStateStore.hasEditAction}
            on:selectClick={handleOnSelect}
            on:previewClick={handleOnPreview}
          />
        </div>
      {:else}
        <HtmlPreviewer htmlContent={templateHtmlContent} renderMode="preview" />
      {/if}
    {/await}
  {/if}
</Drawer>
