<script lang="ts">
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import {companyEntity} from 'Store/companiesStore';
  import type {Shareholder} from 'Store/companiesStore';
  import {currentDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import TimezoneTip from 'Components/Company/Common/TimezoneTip.svelte';
  import ShareholderMultiSelect from 'Components/Company/Common/ShareholderMultiSelect.svelte';
  import {
    selectedShareholder,
    selectedShareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let documentData: CompanyDocument;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let date: any;
  export let showDatetimeSelects: boolean;
  export let showShareholdersBar: boolean;
  export let selectedValues: Array<string> = [];
  export let sendNotification: boolean;
  export let shareholders: Shareholder[];

  const documentTitle: string = documentData ? documentData.title : '';

  const setShareholders = () => {
    if (Object.keys(documentData).length !== 0) {
      const selectedShareholders = documentData.shareholders.map(sh => ({
        value: sh.id.toString(),
        name: shareholders.find(shareholder => shareholder.id === sh.id)
          .fullName,
      }));
      selectedShareholder.set(selectedShareholders);
    } else {
      selectedShareholderTags.set([]);
    }
  };

  const setTags = () => {
    if (Object.keys(documentData).length !== 0) {
      const documentTags =
        documentData.taggedCompanyCommunicationsAttributes.map(tag => ({
          value: tag,
          name: tag,
        }));
      selectedShareholderTags.set(documentTags);
    } else {
      selectedShareholderTags.set([]);
    }
  };

  const updateShareholders = (selectedValues: string[]) => {
    $currentDocument.shareholderIds = selectedValues.filter(
      info => !isNaN(parseInt(info))
    );
  };

  const updateTags = (selectedTags: string[]) => {
    $currentDocument.taggedCompanyCommunicationsAttributes = selectedTags;
  };
</script>

<div class="document-form-fields">
  <div class="form-group">
    <FileInput name="company_document[uploaded_document]" label="Document" />
    {#if Object.keys(documentData).length !== 0}
      <span class="document-notice" data-testid="update-doc-label"
        >Leave blank if no need to update the file</span
      >
    {/if}
  </div>
  <Input
    label="Headline"
    placeholder="Headline"
    name="company_document[title]"
    id="headline"
    value={documentTitle}
  />
  <fieldset class="options-container">
    <legend>Share with members</legend>
    <div class="checkboxes-container">
      <div class="share-box">
        <ShareholderMultiSelect
          companyId={parseInt($companyEntity.id)}
          selectName="company_document[shareholder_ids]"
          bind:shareholders
          bind:companyResource={documentData}
          bind:showShareholdersBar
          {setShareholders}
          {setTags}
          {updateShareholders}
          {updateTags}
        />
      </div>
      <!-- Datetime picker shows up when it's a new document or if it's a scheduled one -->
      {#if Object.keys(documentData).length === 0}
        <div class="schedule-box" data-testid="schedule-box">
          <label>
            <input
              name="schedule"
              type="checkbox"
              bind:checked={showDatetimeSelects}
            />
            Schedule
          </label>
          {#if showDatetimeSelects}
            <input
              class="form-control"
              name="date"
              bind:value={date}
              type="datetime-local"
            />
            <TimezoneTip />
          {/if}
        </div>
      {/if}
      {#if Object.keys(documentData).length !== 0 && documentData.status === 'scheduled'}
        <label>
          Share at
          <input
            class="form-control document-date-picker"
            name="date"
            bind:value={date}
            type="datetime-local"
          />
        </label>
      {/if}
      <label>
        <input
          name="company_document[send_notification]"
          data-testid="company_document[send_notification]"
          type="checkbox"
          bind:checked={sendNotification}
        />
        Send Email Notification
      </label>
    </div>
  </fieldset>
</div>

<style lang="postcss">
  .options-container {
    border: 0.063rem solid #ceccca;
    border-radius: 0.25rem;
    margin-top: 1rem;
    padding-right: 0.5rem;
    padding-left: 0.5rem;

    & legend {
      font-size: 1rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      width: unset;
    }
  }

  .checkboxes-container {
    display: flex;
    flex-direction: column;
  }

  .document-date-picker {
    margin-bottom: 1rem;
  }

  .document-notice {
    color: #857f7a !important;
    font-size: 0.8rem;
  }
</style>
