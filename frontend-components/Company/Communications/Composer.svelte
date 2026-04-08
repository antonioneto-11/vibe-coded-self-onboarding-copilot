<script lang="ts">
  import {onMount} from 'svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import {
    communication,
    currentCommunicationStore,
    stepStore,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import type {CommunicationResources} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import ConfirmationModal from 'Components/Company/Communications/ConfirmationCommunication.svelte';
  import {
    type Company,
    type Shareholder,
    currentCompany,
  } from 'Store/companiesStore';
  import CommunicationPreview from './CommunicationPreview.svelte';
  import type {Labels} from 'Utility/companies/communications/communicationsUtility';
  import {debounce} from 'Utility/companies/communications/communicationsUtility';
  import Form from 'Components/Common/Form/Form.svelte';
  import TimezoneTip from 'Components/Company/Common/TimezoneTip.svelte';
  import ShareholderMultiSelect from 'Components/Company/Common/ShareholderMultiSelect.svelte';
  import InputWithEmojis from 'Components/Common/Form/InputWithEmojis.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import SaveTemplateModal from 'Components/Company/Communications/SaveTemplateModal.svelte';
  import SelectTemplateModal from 'Components/Company/Communications/SelectTemplateModal.svelte';
  import Editor from 'Components/Common/HtmlEditor/Editor.svelte';
  import TestEmail from 'Components/Company/Communications/TestEmail.svelte';
  import {createTemplate} from 'Utility/companies/communications/emailEditor';
  import {sendData} from 'Utility/companies/communications/communicationsUtility';
  import {alerts} from 'Store/globalStore';
  import {EditorTypes} from 'Utility/htmlEditor/editor';
  import {camelizeKeys} from 'Utility/commons/transformKeys';

  export let company: Company;
  export let companyCommunication: CommunicationResources = {};
  export let userId: number;
  export let labels: Labels;
  export let templatesEnabled: boolean = false;
  export let templateName: string = '';
  export let preselectedShareholdersIds: number[] = [];

  const companyId: number = company.id;

  let shareholders: Shareholder[] = [];
  let showShareholdersBar: boolean = true;
  let showDatetimeSelects: boolean = false;
  let isValid: boolean = false;
  let status: string = '';
  let templateEmpty: boolean = true;
  let showCommunicationPreview = false;
  let showSaveTemplateModal = false;
  let emailEditor: SvelteComponentTyped;
  let isModalLoading: boolean = false;

  const setCommunicationParams = async () => {
    if (Object.keys(companyCommunication).length) {
      $communication.jsonEmail = companyCommunication.jsonEmail;
      $communication.jsonPost = companyCommunication.jsonPost;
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

  const openSaveTemplateModal = (): void => {
    showSaveTemplateModal = true;
  };

  currentCompany.set(camelizeKeys(company));

  onMount(async () => {
    $communication.companyId = companyId;
    switch ($stepStore) {
      case 'compose_email':
        $communication.sendNotification = true;
        $communication.updateNewsFeed = false;
        break;
      case 'post_news_feed':
        $communication.sendNotification = false;
        $communication.updateNewsFeed = true;
        break;
    }
    setCommunicationParams();
    if ($communication.id) isValid = true;
  });

  const jsonEmailEmpty = (): boolean => {
    return (
      Object.keys($communication.jsonEmail || {}).length === 0 ||
      $communication.jsonEmail === '' ||
      templateEmpty
    );
  };

  const jsonPostEmpty = (): boolean => {
    return (
      Object.keys($communication.jsonPost || {}).length === 0 ||
      $communication.jsonPost === '' ||
      templateEmpty
    );
  };

  const jsonEmpty = (): boolean | void => {
    return jsonPostEmpty() && jsonEmailEmpty();
  };

  const isEmail = (): boolean => {
    return $stepStore === 'compose_email';
  };

  const editorField = (): string => {
    return isEmail() ? 'jsonEmail' : 'jsonPost';
  };

  const createUpdate = async () => {
    if ($communication.title !== '' && !jsonEmpty()) {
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

  const onHandleSaveTemplate = async event => {
    try {
      if (!templateEmpty) {
        await createTemplate(
          companyId,
          templateName,
          event.detail.jsonFile,
          event.detail.htmlFile
        );
        isModalLoading = false;
        showSaveTemplateModal = false;
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    } catch (error) {
      alerts.add('danger', 'Something went wrong saving template');
    }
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

  const onHandleTestEmail = async () => {
    const action = `${$communication.id}/test_email`;

    await sendData($communication, 'POST', action);
  };

  const onNext = (): void => {
    $communication.jsonPost = $communication.jsonEmail;
  };

  $: if (
    $stepStore === 'compose_email' &&
    $communication.jsonPost &&
    !(
      Object.keys($communication.jsonPost).length === 0 ||
      $communication.jsonPost === ''
    )
  ) {
    $stepStore = 'post_news_feed';
  }

  $: showOptionBox = !(
    $stepStore === 'post_news_feed' && $communication.sendNotification
  );
</script>

<Form class="js-trix-editor-form" id={$stepStore}>
  <div class="container text-muted">
    <div class="card">
      <div class="card-body">
        <div class="d-flex">
          <div class="mr-3">
            {@html `<i class="${labels.icon}" />`}
          </div>
          <div class="d-flex justify-content-between">
            <h4 class="text-neutral font-weight-bold">{labels.header}</h4>
          </div>
        </div>
        <div class="d-flex mb-2" data-testid="disclaimer-subheader">
          <div class="subtitle-text" data-testid="disclaimer-text">
            {labels.subHeaderText}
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
        <span id="save-status" class="d-flex justify-content-end mt-1 mr-5"
          >{status}</span
        >
        <div class="content">
          <InputWithEmojis
            name="headline"
            label={labels.title}
            placeholder={labels.title}
            bind:value={$communication.title}
            on:keyup={debounce(createUpdate, 250)}
            maxLength={254}
          />
          <div class="form-group">
            <label for="company_communication_html_content"
              >{labels.bodyLabel}</label
            >
            <Editor
              bind:this={emailEditor}
              name="communication_content"
              bind:userId
              uid={`company-${companyId}`}
              bind:content={$communication[editorField()]}
              bind:isEmpty={templateEmpty}
              updateValidation={createUpdate}
              on:savetemplate={onHandleSaveTemplate}
              editorType={EditorTypes.EMAIL}
            />
          </div>
          {#if !$communication.publishedAt && showOptionBox}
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
                    bind:preselectedShareholdersIds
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
                {#if $stepStore === 'compose_email'}
                  <label>
                    <input
                      name="update_news_feed"
                      type="checkbox"
                      bind:checked={$communication.updateNewsFeed}
                      disabled={!$communication.sendNotification}
                      data-testid="update-news-feed-checkbox"
                    />
                    Also post an update
                  </label>
                {/if}
              </div>
            </fieldset>
          {/if}
        </div>
      </div>
      <div class="card-footer text-right">
        <TestEmail
          isLoading={!isValid}
          buttonCondition={$stepStore === 'compose_email'}
          on:submit={onHandleTestEmail}
        />
        {#if templatesEnabled}
          <button
            type="button"
            class="btn btn-primary"
            data-testid="save-template-button"
            on:click={() => openSaveTemplateModal()}
            disabled={templateEmpty}
          >
            Save Template
          </button>
        {/if}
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
          {#if !$communication.updateNewsFeed || $stepStore === 'post_news_feed'}
            <ConfirmationModal
              selectedTime={$communication.formatDate}
              scheduleNews={showDatetimeSelects}
              {onSubmit}
              isLoading={!isValid}
              sendNotification={$communication.sendNotification}
              updateNewsFeed={$communication.updateNewsFeed}
              bind:showShareholdersBar
            />
          {:else}
            <button
              type="button"
              class="btn btn-primary"
              data-testid="next-step-button"
              on:click={onNext}
              disabled={!isValid}
            >
              Next
            </button>
          {/if}
        {/if}
      </div>
    </div>
  </div>
</Form>
<CommunicationPreview
  stepContext
  bind:communication={$communication}
  bind:isOpen={showCommunicationPreview}
  class="ql-editor"
/>
{#if templatesEnabled}
  <SaveTemplateModal
    bind:templateName
    bind:isOpen={showSaveTemplateModal}
    bind:isLoading={isModalLoading}
    onSubmit={() => emailEditor.saveTemplate()}
  />
  {#if !Object.keys(companyCommunication).length}
    <div data-testId="select-template-container">
      <SelectTemplateModal {emailEditor} {companyId} />
    </div>
  {/if}
{/if}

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
