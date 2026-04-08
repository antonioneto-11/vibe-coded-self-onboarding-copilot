<script lang="ts">
  import {
    publishPage,
    updatePage,
    requestToPublishPage,
    PageType,
  } from 'Utility/pageUtility';

  import Alert from 'Components/deals/LandingPage/Alert.svelte';
  import {Button} from 'Catalyst/components/Button';

  export let invitationId: number;
  export let canPublish: boolean;
  export let content: string;
  export let initialContent: string;
  export let onSave: Function = () => {};
  export let onPublish: Function = () => {};
  export let onRequestToPublish: Function = () => {};

  let pageValid = false;
  let disableSaveBtn = false;
  let disablePublishBtn = false;
  let showAlert = false;
  let alertMessage: string;

  $: {
    disablePublishBtn = !pageValid;
    disableSaveBtn = pageValid && initialContent === content;
  }

  const handleSave = async (): Promise<void> => {
    const response = await updatePage(PageType.SHW, invitationId, content);

    if (response) {
      showAlert = true;
      if (response.validationErrors) {
        alertMessage =
          'All changes have been saved. ' +
          validationMessage(response.validationErrors);
      } else {
        alertMessage = 'All changes have been saved';
        pageValid = true;
      }

      initialContent = response.draftJsonContent;

      onSave();
    }
  };

  const handlePublish = async (): Promise<void> => {
    const response = await publishPage(PageType.SHW, invitationId);

    if (response) {
      showAlert = true;
      if (response.validationErrors) {
        alertMessage = validationMessage(response.validationErrors);
      } else {
        alertMessage = 'All changes have been published';
      }
      pageValid = false;

      initialContent = response.draftJsonContent;

      onPublish();
    }
  };

  const validationMessage = (validationErrors: string | string[]): string => {
    const message = Array.isArray(validationErrors)
      ? validationErrors.join(', ')
      : validationErrors;

    if (message.includes('Request already created')) return message;

    return (
      'In order to publish this page, please include the ' +
      message +
      ' component(s) as these are required for your raise.'
    );
  };

  const handleRequestToPublish = async () => {
    const response = await requestToPublishPage(PageType.SHW, invitationId);

    if (response) {
      showAlert = true;
      if (response.validationErrors) {
        alertMessage = validationMessage(response.validationErrors);
      } else {
        alertMessage = 'Approval request successfully sent';
      }
      pageValid = false;
      initialContent = response.draftJsonContent;
      onRequestToPublish();
    }
  };
</script>

{#if showAlert}
  <div data-testid="show-page-alert">
    <Alert {alertMessage} bind:showAlert />
  </div>
{/if}

<div class="actions" data-testid="editor-actions">
  <Button
    label="Preview"
    size="md"
    style="text"
    leadingIcon="visibility"
    href="/shw/{invitationId}/preview"
    target="_blank"
  />
  <Button
    label="Save"
    size="md"
    style="tonal"
    data-testid="editor-header-save-button"
    disabled={disableSaveBtn}
    on:click={handleSave}
  />
  {#if canPublish}
    <Button
      label="Publish"
      size="md"
      style="filled"
      data-testid="editor-header-publish-button"
      disabled={disablePublishBtn}
      on:click={handlePublish}
    />
  {:else}
    <Button
      label="Request to publish"
      size="md"
      style="filled"
      data-testid="editor-header-request-to-publish-button"
      disabled={disablePublishBtn}
      on:click={handleRequestToPublish}
    />
  {/if}
</div>

<style lang="scss">
  .actions {
    display: flex;
    justify-content: end;
    gap: 0.5rem;
  }
</style>
