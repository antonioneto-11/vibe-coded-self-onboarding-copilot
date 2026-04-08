<script lang="ts">
  import {onMount} from 'svelte';
  import {
    communication,
    currentCommunicationStore,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {CommunicationResources} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import ConfirmationModal from 'Components/Company/Communications/ConfirmationCommunication.svelte';
  import type {Company, Shareholder} from 'Store/companiesStore';
  import CommunicationPreview from './CommunicationPreview.svelte';
  import {debounce} from 'Utility/companies/communications/communicationsUtility';
  import Form from 'Components/Common/Form/Form.svelte';
  import Editor from 'Components/Common/TextEditor/Editor.svelte';
  import {alerts} from 'Store/globalStore';
  import TimezoneTip from 'Components/Company/Common/TimezoneTip.svelte';
  import ShareholderMultiSelect from 'Components/Company/Common/ShareholderMultiSelect.svelte';
  import InputWithEmojis from 'Components/Common/Form/InputWithEmojis.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let company: Company;
  export let companyCommunication: CommunicationResources = {};
  export let showBackButton: boolean = true;
  export let newStyle: boolean = false;

  const initial = companyCommunication.htmlContent;
  let shareholders: Shareholder[] = [];

  const companyName: string = company.name;
  const companyId: number = company.id;
  const contentAlert: string =
    'The image you want to upload is too large, the maximum size is 2Mb.';

  let showShareholdersBar: boolean = true;
  let showDatetimeSelects: boolean = false;
  let isValid: boolean = false;
  let status: string = '';
  let showCommunicationPreview = false;

  const setCommunicationParams = () => {
    if (Object.keys(companyCommunication).length) {
      $communication.htmlContent = companyCommunication.htmlContent;
      $communication.publishedAt = companyCommunication.publishedAt;
      currentCommunicationStore.updateCommunicationParams(companyCommunication);
      if (companyCommunication.formatDate) {
        showDatetimeSelects = true;
      }
    }
  };

  const setShareholders = () => {
    currentCommunicationStore.updateShareholdersSelected(
      companyCommunication,
      shareholders
    );
  };

  const setTags = () => {
    currentCommunicationStore.updateSelectedShareholderTags(
      companyCommunication
    );
  };

  const updateShareholders = (selectedValues: string[]) => {
    $communication.shareholderIds = selectedValues.filter(
      info => !isNaN(parseInt(info))
    );
  };

  const updateTags = (selectedTags: string[]) => {
    $communication.taggedCompanyCommunicationsAttributes = selectedTags;
  };

  onMount(async () => {
    $communication.companyId = companyId;
    setCommunicationParams();
    if ($communication.id) isValid = true;
  });

  const createUpdate = async () => {
    if ($communication.title !== '' && $communication.htmlContent !== '') {
      status = 'Saving...';
      isValid =
        await currentCommunicationStore.saveCommunication($communication);
      status = isValid ? 'Saved' : '';
    } else {
      isValid = $communication.publishedAt ? true : false;
    }
  };

  const onDraft = async () => {
    if (showShareholdersBar) {
      $communication.shareholderIds = [];
      $communication.taggedCompanyCommunicationsAttributes = [];
      currentCommunicationStore.updateShareWith(null);
    }

    await currentCommunicationStore.onDraft(
      $communication,
      showDatetimeSelects
    );
  };

  const savePublishedNews = async () => {
    await currentCommunicationStore.republish($communication);
  };

  const onSubmit = async () => {
    if (showShareholdersBar) {
      currentCommunicationStore.updateShareWith(null);
    }

    if (showDatetimeSelects) {
      await currentCommunicationStore.onSchedule($communication);
    } else {
      await currentCommunicationStore.onShare($communication);
    }
  };

  const validateMaximumLength = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.value.length >= 254) {
      alerts.add(
        'danger',
        'You have reached the maximum number of characters for the headline in a news release.'
      );
    } else {
      alerts.reset();
    }
  };

  const previewModal = (): void => {
    showCommunicationPreview = true;
  };

  onMount(async () => {
    newStyleStore.set(newStyle);
  });
</script>

{#if showBackButton}
  <div>
    <a
      class="btn btn-link mb-2"
      href="/companies/{companyId}"
      data-testId="go-back-button"
      ><i class="fal fa-fw fa-sm fa-arrow-circle-left" />
      {companyName}
    </a>
    <hr />
  </div>
{/if}
<Form class="js-trix-editor-form">
  <div class="container text-muted">
    <div class="card">
      <div class="card-body">
        <div class="d-flex justify-content-between">
          <h4 class="text-neutral font-weight-bold">Create News Release</h4>
          <span id="save-status">{status}</span>
        </div>
        <div class="d-flex mb-4" data-testid="disclaimer-subheader">
          <div class="subtitle-text" data-testid="disclaimer-text">
            Share news with your audience and view email analytics.
            <Tooltip
              tooltipText="1. If the user has unsubscribed from all DealMaker emails, no email will be delivered to the user. 2. In rare occurrences beyond DealMaker’s control where some unique open and click events may not be tracked. For example, some third-party email clients and browser extensions block tracking pixels, including those that track email opens and clicks. These are the exception rather than the rule, but may impact open rates and click rates for some users."
            >
              <i
                class="fal fa-fw fa-info-circle"
                data-testid="disclaimer-icon"
              />
            </Tooltip>
          </div>
        </div>
        <div class="content">
          <InputWithEmojis
            name="headline"
            label="Headline"
            placeholder="Headline"
            bind:value={$communication.title}
            on:input={validateMaximumLength}
            on:keyup={debounce(createUpdate, 250)}
            maxLength={254}
          />
          <div class="form-group">
            <label for="company_communication_html_content">News Release</label>
            <Editor
              update={debounce(createUpdate, 250)}
              id="company_communication"
              placeholder="Enter the news release content here."
              bind:content={$communication.htmlContent}
              maxCapacity={2 ** 20}
              maxCapacityAlert={contentAlert}
              {initial}
            />
          </div>
          {#if !$communication.publishedAt}
            <fieldset
              class="options-container"
              data-testid="select-shareholder"
            >
              <label for="share_with_all">Share with members</label>
              <div class="checkboxes-container">
                <div class="share-box">
                  <ShareholderMultiSelect
                    {companyId}
                    bind:shareholders
                    bind:companyResource={companyCommunication}
                    bind:showShareholdersBar
                    shareableStore={currentCommunicationStore}
                    enableSearchByStatus
                    {setShareholders}
                    {setTags}
                    {updateShareholders}
                    {updateTags}
                  />
                </div>
                <div class="schedule-box">
                  <label>
                    <input
                      name="schedule"
                      type="checkbox"
                      bind:checked={showDatetimeSelects}
                      data-testid="schedule-checkbox"
                    />
                    Schedule
                  </label>
                  {#if showDatetimeSelects}
                    <input
                      class="form-control"
                      name="date"
                      bind:value={$communication.formatDate}
                      type="datetime-local"
                      data-testid="schedule-datetime-input"
                    />
                    <TimezoneTip />
                  {/if}
                </div>
                <label>
                  <input
                    name="send_notification"
                    type="checkbox"
                    bind:checked={$communication.sendNotification}
                    disabled={!$communication.updateNewsFeed}
                    data-testid="send-notification-checkbox"
                  />
                  Send Email Notification
                </label>
                <label>
                  <input
                    name="update_news_feed"
                    type="checkbox"
                    bind:checked={$communication.updateNewsFeed}
                    disabled={!$communication.sendNotification}
                    data-testid="update-news-feed-checkbox"
                  />
                  Also update news feed
                </label>
              </div>
            </fieldset>
          {/if}
        </div>
      </div>
      <div class="card-footer text-right">
        <button class="btn btn-link btn-sm" on:click={previewModal}>
          Preview
        </button>
        {#if $communication.publishedAt}
          <button
            type="submit"
            class="btn btn-primary"
            data-testid="save-published-button"
            on:click={() => savePublishedNews()}
            disabled={!isValid}>Save</button
          >
        {:else}
          <button
            type="submit"
            class="btn btn-primary"
            data-testid="save-draft-button"
            on:click={() => onDraft()}
            disabled={!isValid}>Save as Draft</button
          >
          <ConfirmationModal
            selectedTime={$communication.formatDate}
            scheduleNews={showDatetimeSelects}
            {onSubmit}
            isLoading={!isValid}
            sendNotification={$communication.sendNotification}
            updateNewsFeed={$communication.updateNewsFeed}
            bind:showShareholdersBar
          />
        {/if}
      </div>
    </div>
  </div>
</Form>
<CommunicationPreview
  bind:communication={$communication}
  bind:isOpen={showCommunicationPreview}
  class="ql-editor"
/>

<style lang="postcss">
  .options-container {
    border: 0.063rem solid #ceccca;
    border-radius: 0.25rem;
    margin-top: 1rem;
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }

  .checkboxes-container {
    display: flex;
    flex-direction: column;
  }
</style>
