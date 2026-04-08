<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import {kebabCase} from 'lodash';
  import type {AppContext} from 'Store/sveltekit/store';
  import Spinner from 'Components/Common/Spinner.svelte';
  import CampaignEmailDrawer from 'Components/Ttw/ReservationCampaigns/Settings/emails/CampaignEmailDrawer.svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';
  import {currentCampaign, currentCompanyId} from 'Store/ttw/campaignStore';
  import {Button} from 'Catalyst/components/Button';
  import type {Page} from 'Types/pages/pagesTypes';
  import {getCampaignEmailPage} from 'Utility/ttw/campaignUtility';
  import {currentUser} from 'Store/currentUserStore';
  import {getEmailDrawerData} from 'Utility/ttw/campaignEmailUtility';
  import {CampaignState} from 'Types/Ttw/TtwTypes';
  import {settingsStore} from 'Store/ttw/settingSteps';
  import {selectSection} from 'Store/launchChecklistStore';
  import {mergeContentsStore, PageableType} from 'Types/beefreeConfigStore';

  export let emailType: string = '';

  const {redirectTo}: AppContext = getContext('sveltekit');

  let hidden: boolean = true;
  let loadingEditor: boolean = true;
  let emailPage: Page;
  let pageHtmlContent: string = '';
  let pageJsonContent: string = '{}';

  const handleCloseDrawer = (): void => {
    loadingEditor = true;
  };

  const handleRedirect = (): void => {
    const currentEmailIndex = $currentCampaign.emails.findIndex(
      email => email.kind === emailType
    );
    const nextEmail = $currentCampaign.emails
      .slice(currentEmailIndex + 1)
      .find(email => email.enabled);
    const emailKind = kebabCase(nextEmail?.kind);

    if (emailKind) {
      redirectTo(emailKind);
      selectSection($settingsStore, emailKind);
    } else {
      redirectTo(
        `/v2/ttw/${$currentCompanyId}/campaigns/${$currentCampaign.id}/settings/invite-contacts`
      );
      selectSection($settingsStore, 'invite-contacts');
    }
  };

  const loadCampaignEmailPage = async () => {
    emailPage = await getCampaignEmailPage(emailType, 'preview');

    if (emailPage) {
      pageHtmlContent = emailPage.htmlContent;
      pageJsonContent = emailPage.jsonContent || '{}';
    }
  };

  $: emailData = getEmailDrawerData(
    $currentUser?.full_name,
    $currentCampaign?.companyName
  );
  $: drawerTitle = emailData[emailType]?.title;
  $: defaultSubject = emailData[emailType]?.defaultSubject;

  $: campaignEmail = $currentCampaign.emails?.find(
    email => email.kind === emailType
  );
  $: emailEdited = campaignEmail?.edited;
  $: campaignEmailId = campaignEmail?.id;
  $: emailContentPromise = emailType && loadCampaignEmailPage();

  onMount(async () => {
    await mergeContentsStore.load(PageableType.TTW_CAMPAIGN_EMAIL);
  });
</script>

{#await emailContentPromise}
  <div class="loading" data-testId="spinner-page">
    <Spinner />
  </div>
{:then}
  <div class="flex justify-end items-end">
    <Button
      label="Edit"
      size="md"
      style="filled"
      data-testId="edit-button"
      on:click={() => (hidden = false)}
    />
  </div>
  <div class="mt-4">
    <HtmlPreviewer bind:htmlContent={pageHtmlContent} />
    {#if emailEdited && $currentCampaign.state !== CampaignState.LAUNCHED}
      <FloatingFormActions
        class="fixed bottom-10"
        primaryLabel="Save & Next"
        on:primary-action={handleRedirect}
      />
    {/if}
  </div>

  <CampaignEmailDrawer
    title={drawerTitle}
    {campaignEmailId}
    {emailType}
    {defaultSubject}
    bind:hidden
    bind:loading={loadingEditor}
    bind:htmlContent={pageHtmlContent}
    bind:content={pageJsonContent}
    on:close={handleCloseDrawer}
  />
{/await}

<style lang="scss">
  .loading {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
  }
</style>
