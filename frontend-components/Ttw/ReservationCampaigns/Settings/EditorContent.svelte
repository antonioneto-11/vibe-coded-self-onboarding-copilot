<script lang="ts">
  import Editor from 'Components/Common/HtmlEditor/EditorWrapperContent.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import type {SvelteComponent} from 'svelte';
  import {createEventDispatcher, onMount} from 'svelte';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {createTemplate, updateTemplate, getPage} from 'Utility/pageUtility';
  import {updateCampaignPage} from 'Utility/ttw/campaignUtility';

  export let pageId: string = undefined;
  export let editor: SvelteComponent;
  export let saveTemplateModalOpen: boolean = false;
  export let showSubjectLine: boolean = false;
  export let entityType: string = 'TtwCampaign';
  export let saveLoading: boolean = false;
  export let templateName: string = '';
  export let pageCustomized: boolean = false;
  export let loading: boolean = true;
  export let renderMode: string = 'production';

  let content: string = '{}';
  const dispatch = createEventDispatcher();

  const handleSavePage = async (event: CustomEvent): Promise<void> => {
    const content = event.detail;

    const {htmlContent} = await updateCampaignPage({
      htmlContent: content.htmlFile,
      jsonContent: content.jsonFile,
      name: templateName,
    });

    if (!pageCustomized) {
      const {name} = await createTemplate(templateName, pageId);
      await updateCampaignPage({name});

      templateName = name;
      pageCustomized = true;
      saveTemplateModalOpen = false;
    } else {
      await updateTemplate(
        templateName,
        content.htmlFile,
        content.jsonFile,
        pageId
      );
    }

    dispatch('pageSaved', {htmlFile: htmlContent, jsonFile: content.jsonFile});
    saveLoading = false;
  };

  onMount(async () => {
    const {name, customizedFromEditor, draftJsonContent} = await getPage(
      entityType,
      $currentCampaign.id,
      pageId,
      renderMode
    );

    pageCustomized = customizedFromEditor;
    content = draftJsonContent;

    if (pageCustomized) {
      templateName = name;
    }
  });
</script>

<div class="editor-content-container" data-testid="editor-content-container">
  {#if loading}
    <div class="loading" data-testid="loading">
      <Spinner />
    </div>
  {/if}
  <div class="editor-container" data-testid="editor-container">
    <Editor
      bind:editor
      emailEditorUid={`template-${pageId}`}
      formId={`${pageId}-form`}
      bind:content
      bind:showSubjectLine
      on:loaded={() => (loading = false)}
      on:savetemplate={handleSavePage}
      editorType={EditorTypes.PAGE}
    />
  </div>
</div>

<style lang="scss">
  .editor-content-container {
    height: 100%;
  }

  .editor-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow-x: auto;
  }

  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
  }
</style>
