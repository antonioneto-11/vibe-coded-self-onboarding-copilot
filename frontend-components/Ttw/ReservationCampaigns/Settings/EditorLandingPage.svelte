<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import EditorContent from 'Components/Ttw/ReservationCampaigns/Settings/EditorContent.svelte';
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import SaveButtonWrapper from 'Components/Ttw/ReservationCampaigns/Settings/SaveButtonWrapper.svelte';
  import type {SvelteComponent} from 'svelte';
  import {createBlankPage, createPageFromTemplate} from 'Utility/pageUtility';
  import EditorTemplateCatalog from 'Components/Ttw/ReservationCampaigns/EditorTemplateCatalog.svelte';
  import EditorHeader from 'Components/Ttw/ReservationCampaigns/EditorHeader.svelte';
  import {CampaignState} from 'Types/Ttw/TtwTypes';

  export let pageId: string = '';
  export let hidden: boolean = true;
  export let loading: boolean = true;

  const dispatch = createEventDispatcher();

  let saveTemplateModalOpen: boolean = false;
  let saveLoading: boolean = false;
  let editor: SvelteComponent;
  let templateName: string = '';
  let pageCustomized: boolean = false;

  let editMode: boolean = true;
  let templatePreview: boolean = false;
  let previewedTemplate;

  const handleSaveTemplate = (event: CustomEvent): void => {
    saveLoading = true;
    templateName = event.detail.templateName;
    editor.saveTemplate();
  };

  const selectCatalogTemplate = async (event: CustomEvent): Promise<void> => {
    loading = true;
    const templateId = event.detail.id.toString();
    const campaignId = $currentCampaign.id;

    if (templateId) {
      const {id, htmlContent, jsonContent} = await createPageFromTemplate(
        'TtwCampaign',
        campaignId,
        templateId
      );
      pageId = id?.toString();
      dispatch('pageSaved', {
        htmlFile: htmlContent,
        jsonFile: jsonContent,
        persist: true,
      });
    } else {
      const {id, htmlContent, jsonContent} = await createBlankPage(
        'TtwCampaign',
        campaignId
      );
      pageId = id?.toString();
      dispatch('pageSaved', {
        htmlFile: htmlContent,
        jsonFile: jsonContent,
        persist: true,
      });
    }
    editMode = true;
  };

  $: if (!editMode) {
    templateName = '';
  }

  $: if (hidden) {
    editMode = true;
    templatePreview = false;
  }
</script>

<Drawer bind:hidden>
  <div slot="header">
    <div class="drawer-lading-page-header">
      <EditorHeader
        title={$currentCampaign.name}
        bind:saveTemplateModalOpen
        bind:editMode
        bind:templatePreview
        {previewedTemplate}
        on:select={selectCatalogTemplate}
        showDropdown={$currentCampaign.state !== CampaignState.DRAFT}
      />
      <div>
        {#if !loading && editMode}
          <SaveButtonWrapper
            bind:templateName
            bind:pageCustomized
            bind:saveTemplateModalOpen
            on:savepage={() => editor.saveTemplate()}
            on:savetemplate={handleSaveTemplate}
            bind:saveLoading
          />
        {/if}
      </div>
    </div>
  </div>
  {#if editMode}
    <EditorContent
      {pageId}
      renderMode="preview"
      bind:editor
      bind:saveTemplateModalOpen
      bind:saveLoading
      bind:templateName
      bind:pageCustomized
      bind:loading
      on:pageSaved
    />
  {:else}
    <EditorTemplateCatalog
      bind:templatePreview
      bind:previewedTemplate
      on:selectClick={selectCatalogTemplate}
    />
  {/if}
</Drawer>

<style lang="scss">
  .drawer-lading-page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
