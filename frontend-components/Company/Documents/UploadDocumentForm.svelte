<script lang="ts">
  import {
    documentsStore,
    currentDocument,
  } from 'Store/engage/issuer/CompanyDocumentsStore';
  import {alerts} from 'Store/globalStore';
  import type {SvelteComponent} from 'svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import DocumentForm from './DocumentForm.svelte';
  import {originURL} from 'Utility/fetchAuth';
  import {
    selectedShareholder,
    selectedShareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';
  import {newStyleStore} from 'Store/newStyleStore';
  import {getCompanyIdFromUrl} from 'Utility/url';

  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());

  let formData: FormData = new FormData();
  let isOpen: boolean = false;
  let isLoading: boolean = false;
  let modalElement: SvelteComponent;
  let sendNotification: boolean = false;
  let isValid: boolean = false;
  let showShareholdersBar: boolean = false;

  let selectedValues: Array<string> = [];
  let formType: string;
  const companyId = getCompanyIdFromUrl();
  const bulkUploadsPath: URL = new URL(
    `/companies/${companyId}/documents/bulk_uploads`,
    originURL
  );

  const validationSchema: ValidationSchema = {
    'company_document[title]': 'required|label:[headline]',
    'company_document[uploaded_document]': 'attached|label:[document]',
  };

  let formatDate = now.toISOString().slice(0, 16);

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalElement.toggleNoScroll();
    if (!isOpen) {
      selectedShareholder.set([]);
      selectedShareholderTags.set([]);
    }
  };

  const toggleFormType = (state: string): void => {
    formType = state;
  };

  const objectToFormData = (data: object): void => {
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    let {shareholderIds = [], taggedCompanyCommunicationsAttributes = []} =
      $currentDocument;

    if (showShareholdersBar) {
      shareholderIds = [];
      taggedCompanyCommunicationsAttributes = [];
    }

    // selected  shareholder
    if (
      shareholderIds.length > 0 ||
      taggedCompanyCommunicationsAttributes.length > 0
    ) {
      formData.append(
        'company_document[shareholder_ids]',
        JSON.stringify(shareholderIds)
      );
      formData.append(
        'company_document[tagged_company_documents_attributes]',
        JSON.stringify(taggedCompanyCommunicationsAttributes)
      );
    }

    // send_notification param
    if (sendNotification) {
      formData.append('company_document[send_notification]', '1');
    } else {
      formData.append('company_document[send_notification]', '0');
    }

    // share_at params
    if (formType === 'schedule') {
      const date = new Date(formatDate);
      date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
      formData.append(
        'company_document[share_at(1i)]',
        date.getFullYear().toString()
      );
      formData.append(
        'company_document[share_at(2i)]',
        (date.getMonth() + 1).toString()
      );
      formData.append(
        'company_document[share_at(3i)]',
        date.getDate().toString()
      );
      formData.append(
        'company_document[share_at(4i)]',
        ('0' + date.getHours()).slice(-2).toString()
      );
      formData.append(
        'company_document[share_at(5i)]',
        ('0' + date.getMinutes()).slice(-2).toString()
      );
    }
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;
    isValid = event.detail.isValid;

    if (
      $currentDocument.shareholderIds.length === 0 &&
      $currentDocument.taggedCompanyCommunicationsAttributes.length === 0 &&
      !showShareholdersBar
    ) {
      isLoading = false;
      isValid = false;
      return;
    }

    if (event.detail.isValid) {
      objectToFormData(event?.detail?.data);

      try {
        switch (formType) {
          case 'draft':
            await documentsStore.uploadCompanyDocument(formData);
            break;
          case 'share':
            await documentsStore.shareCompanyDocument(formData);
            break;
          case 'schedule':
            await documentsStore.scheduleCompanyDocument(formData);
            break;
          default:
            break;
        }
      } catch (error) {
        toggleModal(false);
        alerts.add('danger', error.message, true, true);
      }
      selectedValues = [];
      toggleModal(false);
    }
    isLoading = false;
    isValid = false;
    formData = new FormData();
  };
</script>

<div class="button-container">
  <div class="action-buttons">
    {#if $newStyleStore}
      <CatalystApp>
        <Button
          style="tonal"
          label="Upload document"
          on:click={() => toggleModal(true)}
          data-testid="upload-doc-button"
        />
        <Button
          style="tonal"
          label="Bulk Uploads"
          on:click={() => (window.location.href = bulkUploadsPath.toString())}
        />
      </CatalystApp>
    {:else}
      <button
        type="button"
        class="btn btn-primary text-capitalize"
        on:click={() => toggleModal(true)}
        data-testid="upload-doc-button"
      >
        Upload Document
      </button>
      <a
        class="btn btn-bulk-upload"
        data-testid="bulk-upload-button"
        href={bulkUploadsPath.toString()}
      >
        Bulk Uploads</a
      >
    {/if}
  </div>
</div>
<DocumentForm
  schema={validationSchema}
  formSubmit={onSubmit}
  {toggleFormType}
  bind:date={formatDate}
  {isLoading}
  bind:selectedValues
  bind:isValid
  bind:isOpen
  bind:modalElement
  bind:sendNotification
  bind:showShareholdersBar
/>

<style lang="postcss">
  .btn-bulk-upload {
    display: flex;
    align-items: center;
    justify-content: center;
    background: white;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    transition: border-radius 0.8s ease;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;

    &:focus {
      box-shadow: none;
    }
  }

  .action-buttons {
    display: flex;
    flex-direction: column;
    margin: 0.5rem 0;

    & .btn {
      margin: 0.25rem 0;
      min-width: fit-content;
    }

    @media screen and (min-width: 576px) {
      flex-direction: row;
      gap: 0.5rem;
      align-items: center;
    }
  }
</style>
