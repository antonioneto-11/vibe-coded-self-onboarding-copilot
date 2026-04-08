<script lang="ts">
  import type {SvelteComponent} from 'svelte';

  import {
    getPageTemplate,
    updatePageTemplate,
  } from 'Utility/page/templateUtility';

  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import ShwEditor from 'Components/Common/HtmlEditor/Editor/Shw.svelte';

  export let pageTemplateId: number;

  let content: string;
  let initialContent: string;
  let editor: SvelteComponent = null;

  let isSaving = false;

  const loadContent = async (): Promise<string> => {
    return (await getPageTemplate(pageTemplateId)).jsonContent;
  };

  const handleSave = async () => {
    isSaving = true;
    editor.saveTemplate();
  };

  const updateTemplate = async (event: CustomEvent) => {
    await updatePageTemplate(
      pageTemplateId,
      event.detail.jsonFile,
      event.detail.htmlFile
    );
    initialContent = content;
    isSaving = false;
  };
</script>

<CatalystApp>
  <div class="h-[75vh]">
    <div class="flex justify-end my-3 mr-3">
      <Button
        label={isSaving ? 'Saving...' : 'Save'}
        size="md"
        style="tonal"
        data-testid="editor-header-save-button"
        disabled={isSaving || initialContent === content}
        on:click={handleSave}
      />
    </div>
    <ShwEditor
      id={pageTemplateId}
      {loadContent}
      bind:content
      bind:initialContent
      bind:editor
      dealmakerEmbeddableTargetId="dealmakerEmbeddable"
      on:savetemplate={updateTemplate}
    />
  </div>
</CatalystApp>
