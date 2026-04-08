<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Card from 'Catalyst/components/Card/Card.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import HtmlPreviewer from 'Components/Common/TemplateList/HtmlPreviewer.svelte';
  import {
    currentCampaign,
    invitedContactsStore,
    isContactsInvited,
    launchCampaign,
    postInviteContacts,
  } from 'Store/ttw/campaignStore';
  import {getPage} from 'Utility/pageUtility';

  export let open: boolean = false;

  let htmlPageContent: string = '';

  const isLadingPagedEdited: boolean = $currentCampaign.customizedFromEditor;
  const isEmailsEdited: boolean = $currentCampaign.emailConfigured
    ? $currentCampaign.enabledEmailsEdited
    : false;

  const handleInviteContacts = async (): Promise<boolean> => {
    const inviteAll = $invitedContactsStore.inviteAll;
    if (inviteAll) {
      return await postInviteContacts({inviteAll});
    } else {
      return await postInviteContacts({
        shareholdersIds: $invitedContactsStore.shareholdersIds,
        tags: $invitedContactsStore.tags,
        status: $invitedContactsStore.status,
      });
    }
  };

  const handleLaunchCampaign = async (): Promise<void> => {
    if (isLadingPagedEdited && isEmailsEdited) {
      const result = await handleInviteContacts();

      if (result) {
        await launchCampaign();
      }
    }

    open = false;
  };

  const loadPage = async () => {
    if ($currentCampaign.pageId) {
      const {htmlContent} = await getPage(
        'TtwCampaign',
        $currentCampaign.id,
        $currentCampaign.pageId,
        'preview'
      );
      htmlPageContent = htmlContent;
    }
  };
</script>

<div class="launch-container">
  <Modal
    bind:open
    size="md"
    on:close={() => (open = false)}
    data-testid="launch-modal"
    title={$currentCampaign.name}
  >
    <svelte:fragment slot="body">
      <div class="mt-6 mx-6 rounded-2xl border">
        {#await loadPage()}
          <div class="preview-wrapper-container" />
        {:then}
          <HtmlPreviewer
            htmlContent={htmlPageContent}
            toggleResolution={false}
          />
        {/await}
      </div>
      <div class="px-6 mt-4">
        <Card>
          <div class="py-2 grid grid-flow-row gap-3">
            <div
              data-testId="landing-page-status-container"
              class="check-container"
              class:checked={isLadingPagedEdited}
            >
              <p class="text">Landing page</p>
              <Icon density="compact" name="check_circle" size="16dp" filled />
            </div>
            <div
              data-testId="emails-status-container"
              class="check-container"
              class:checked={isEmailsEdited}
            >
              <p class="text">Emails</p>
              <Icon density="compact" name="check_circle" size="16dp" filled />
            </div>
            <div
              data-testId="contacts-status-container"
              class="check-container"
              class:checked={$isContactsInvited}
            >
              <p class="text">Contacts invited</p>
              <Icon density="compact" name="check_circle" size="16dp" filled />
            </div>
          </div>
        </Card>
      </div>
      <p class="congrats-text">
        Great job! You are all set to to launch your reservation campaign!
      </p>
    </svelte:fragment>
    <svelte:fragment slot="footer">
      <div class="w-fit mx-auto">
        <Button
          label="Launch now"
          leadingIcon="rocket_launch"
          size="md"
          style="filled"
          disabled={!isLadingPagedEdited || !isEmailsEdited}
          on:click={handleLaunchCampaign}
        />
      </div>
    </svelte:fragment>
  </Modal>
</div>

<style lang="scss">
  .launch-container {
    & :global(.preview-wrapper-container) {
      height: 248px;
    }

    & :global(iframe) {
      border-radius: 16px;
    }
  }

  .check-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-weight: 500;
    line-height: 24px;
    color: #d0d5dd;

    .text {
      color: #1d2939;
    }
  }

  .checked {
    color: #2aa298;
  }

  .congrats-text {
    margin: 16px 0;
    text-align: center;
    color: #667085;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }
</style>
