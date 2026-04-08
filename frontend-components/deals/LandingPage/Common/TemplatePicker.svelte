<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import type {TemplateListResponse} from 'Types/Editor/template';

  import {getTemplateList} from 'Utility/deals/landingPage/edit/chooseTemplate';
  import {
    upsertPageFromTemplate,
    updatePage,
    PageType,
  } from 'Utility/pageUtility';

  import PreviewDrawer from 'Components/deals/LandingPage/Edit/PreviewDrawer.svelte';
  import TemplateWrapper from 'Components/Common/TemplateList/TemplateWrapper.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getPageTemplateContent} from 'Utility/companies/templates';

  export let companyId: number;
  export let invitationId: number;
  export let pageId: number;
  let hidePreview: boolean = true;
  let templateHtmlContent: string;
  let templateId: string;

  let templateList: TemplateListResponse;

  const dispatch = createEventDispatcher();

  const fetchTemplates = async (): Promise<void> => {
    templateList = await getTemplateList(companyId);
  };

  const onSelect = async (event: CustomEvent<{id: number}>): Promise<void> => {
    const templateId = event.detail.id.toString();

    if (templateId) {
      const {id} = await upsertPageFromTemplate(
        'Invitation',
        invitationId,
        templateId
      );

      pageId = id;
    } else {
      const {id} = await updatePage(PageType.SHW, invitationId, '{}', false);

      pageId = id;
    }

    dispatch('select');
  };

  const handleOnPreview = async ({detail}) => {
    const {htmlContent} = await getPageTemplateContent(companyId, detail.id);
    templateHtmlContent = htmlContent;
    templateId = detail.id;
    hidePreview = false;
  };

  const handleExitTemplatePreview = () => {
    hidePreview = true;
  };
</script>

{#await fetchTemplates()}
  <Spinner />
{:then}
  <TemplateWrapper
    items={templateList}
    on:selectClick={onSelect}
    on:previewClick={handleOnPreview}
  />
  <PreviewDrawer
    bind:hidden={hidePreview}
    {templateId}
    {templateHtmlContent}
    on:back={handleExitTemplatePreview}
    on:select={onSelect}
  />
{/await}
