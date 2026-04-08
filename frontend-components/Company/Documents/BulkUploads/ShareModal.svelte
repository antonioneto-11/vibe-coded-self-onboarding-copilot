<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import Editor from 'Components/Common/HtmlEditor/Editor.svelte';
  import {getCurrentUserId} from 'Utility/document';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {currentCompany} from 'Store/companiesStore';
  import type {IEntityContentJson} from '@beefree.io/sdk/types';
  import TestEmail from 'Components/Company/Communications/TestEmail.svelte';
  import {sendUploadTestEmail} from 'Utility/companies/engage/DocumentUtilities';
  import {alerts} from 'Store/globalStore';

  export let disabled = false;
  export let loading = false;
  export let onShare = () => {};
  export let toggleModal: Function;
  export let shareModalOpen: boolean = false;
  export let sendNotification: boolean = false;
  export let jsonNotificationMessage: IEntityContentJson;
  export let sendConfidentialEmail: boolean = false;

  const userId: number = getCurrentUserId();

  let templateEmpty: boolean = true;

  const onHandleTestEmail = async () => {
    try {
      await sendUploadTestEmail(
        userId,
        sendConfidentialEmail,
        jsonNotificationMessage
      );
    } catch (error) {
      alerts.add('Danger', 'Something went wrong sending test email.');
    }
  };
</script>

<Button
  class="btn btn-primary my-1 submit-button"
  {disabled}
  id="share"
  data-testid="button-share"
  on:click={async () => {
    await toggleModal();
  }}
  isLoading={loading}
>
  Share document
</Button>
<Modal
  centered
  isOpen={shareModalOpen}
  newLayout
  mediumContent
  xLContent={sendNotification}
  close={toggleModal}
  id="shareModal"
>
  <div slot="title">
    <span class="share-moldal-title">Share Documents?</span>
  </div>
  <div slot="content">
    <span class="share-modal-description"
      >The documents will be shared with all the selected shareholders.</span
    >
    <div class="checkbox-container">
      <Checkbox
        name="send-notification"
        label="Send Email Notification"
        bind:isChecked={sendNotification}
      />
      {#if sendNotification}
        <div transition:slide={{duration: 200, easing: sineInOut}} id="editor">
          <Editor
            {userId}
            compact
            uid={`company-${$currentCompany.id}`}
            bind:content={jsonNotificationMessage}
            bind:isEmpty={templateEmpty}
            editorType={EditorTypes.EMAIL}
          />
        </div>
      {/if}
    </div>
  </div>
  <div slot="footer" class="footer-container">
    <div class="share-footer" class:send-notification={sendNotification}>
      {#if sendNotification}
        <Checkbox
          name="confidential"
          label="Confidential?"
          bind:isChecked={sendConfidentialEmail}
        />
      {/if}
      <div class="buttons-container">
        {#if sendNotification}
          <TestEmail isLoading={templateEmpty} on:submit={onHandleTestEmail} />
        {/if}
        <Button
          class="btn btn-primary my-1 submit-button"
          {disabled}
          id="share-modal"
          data-testid="button-share-modal"
          on:click={async () => {
            await onShare();
          }}
          isLoading={loading}
        >
          Share document
        </Button>
      </div>
    </div>
  </div>
</Modal>

<style lang="postcss">
  .checkbox-container {
    margin-top: 1rem;
  }

  .footer-container {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }

  .share-moldal-title {
    padding-top: 1.25rem;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
  }

  .share-modal-description {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
  }

  .share-footer {
    display: flex;
    align-items: center;
    justify-content: end;
    width: 100%;

    &.send-notification {
      justify-content: space-between;
    }
  }

  .buttons-container {
    display: flex;
    align-items: center;
  }
</style>
