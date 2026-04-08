<script lang="ts">
  import {currentCompanyId} from 'Store/ttw/campaignStore';
  import {getTemplateList} from 'Utility/ttw/campaignUtility';
  import TemplateWrapper from 'Components/Common/TemplateList/TemplateWrapper.svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import {getPageTemplateContent} from 'Utility/companies/templates';

  export let type: string = 'ttw';
  export let previewedTemplate: string = '';
  export let templatePreview: boolean;

  let templateHtmlContent: string;

  const previewCatalogTemplate = async (event: CustomEvent): Promise<void> => {
    templatePreview = true;
    const templateId = event.detail.id;

    const {htmlContent} = await getPageTemplateContent(
      $currentCompanyId,
      templateId
    );

    previewedTemplate = templateId;
    templateHtmlContent = htmlContent;
  };
</script>

{#await getTemplateList(type) then list}
  {#if !templatePreview}
    <div class="p-4">
      <TemplateWrapper
        items={list}
        on:selectClick
        on:previewClick={previewCatalogTemplate}
      />
    </div>
  {:else}
    <HtmlPreviewer htmlContent={templateHtmlContent} renderMode="preview" />
  {/if}
{/await}
