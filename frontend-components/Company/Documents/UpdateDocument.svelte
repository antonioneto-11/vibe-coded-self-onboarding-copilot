<script lang="ts">
  import {
    documentsStore,
    currentDocument,
  } from 'Store/engage/issuer/CompanyDocumentsStore';
  import {alerts} from 'Store/globalStore';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {SvelteComponentTyped} from 'svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import DocumentForm from './DocumentForm.svelte';
  import {
    selectedShareholder,
    selectedShareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let document: CompanyDocument;

  const documentDate = new Date(document.shareAt);
  documentDate.setMinutes(
    documentDate.getMinutes() - documentDate.getTimezoneOffset()
  );

  let formatDate = documentDate.toISOString().slice(0, 16);
  let formData: FormData = new FormData();
  let isOpen: boolean = false;
  let isLoading: boolean = false;
  let modalElement: SvelteComponentTyped;
  const sendNotification: boolean = true;
  let isValid: boolean = false;
  let selectedValues: Array<string> = [];
  let showShareholdersBar: boolean = false;

  let subaction: string;

  const validationSchema: ValidationSchema = {
    'company_document[title]': 'required|label:[headline]',
  };

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalElement.toggleNoScroll();
    if (!isOpen) {
      selectedShareholder.set([]);
      selectedShareholderTags.set([]);
    }
  };

  const toggleSubaction = (state: string): void => {
    subaction = state;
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

    // subaction method
    formData.append('subaction', subaction);

    // send_notification param
    if (sendNotification) {
      formData.append('company_document[send_notification]', '1');
    } else {
      formData.append('company_document[send_notification]', '0');
    }

    // share_at params
    if (subaction === 'save_and_reschedule') {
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
      $currentDocument.taggedCompanyCommunicationsAttributes.length === 0
    ) {
      isLoading = false;
      isValid = false;
      return;
    }

    if (event.detail.isValid) {
      objectToFormData(event?.detail?.data);

      try {
        await documentsStore.updateCompanyDocument(formData, document.id);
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

<div
  class="document-link"
  on:click={() => toggleModal(true)}
  data-testid="document-edit-button"
>
  {document.title}
</div>

<DocumentForm
  documentData={document}
  schema={validationSchema}
  formSubmit={onSubmit}
  toggleFormType={toggleSubaction}
  bind:date={formatDate}
  {isLoading}
  bind:selectedValues
  bind:isValid
  bind:isOpen
  bind:modalElement
  bind:showShareholdersBar
/>

<style lang="postcss">
  .document-link {
    cursor: pointer;
    max-width: 30rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
