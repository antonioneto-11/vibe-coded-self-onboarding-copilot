<script lang="ts">
  import {onMount, getContext} from 'svelte';
  import type {AppContext} from 'Store/sveltekit/store';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {PageableType} from 'Types/beefreeConfigStore';
  import {getPage} from 'Utility/pageUtility';
  import {currentCampaign, currentCompanyId} from 'Store/ttw/campaignStore';

  export let campaignId: number;
  export let pageId: string;
  export let htmlContent: string;

  const {redirectTo}: AppContext = getContext('sveltekit');
  const getPageContent = async (): Promise<void> => {
    const currentPage = await getPage(
      PageableType.TTW_CAMPAIGN,
      campaignId,
      pageId,
      'preview'
    );

    htmlContent = currentPage.htmlContent;
  };

  onMount(async () => {
    await getPageContent();
  });

  $: isValid =
    $currentCampaign.pageAssigned && $currentCampaign.customizedFromEditor;

  const onHandleSaveAndNext = () => {
    if (isValid) {
      redirectTo(
        `/v2/ttw/${$currentCompanyId}/campaigns/${$currentCampaign.id}/settings/emails`
      );
    }
  };
</script>

<HtmlPreviewer bind:htmlContent />
{#if $currentCampaign.customizedFromEditor}
  <FloatingFormActions
    class="fixed bottom-10"
    primaryLabel="Save & Next"
    disabled={!isValid}
    on:primary-action={onHandleSaveAndNext}
  />
{/if}
