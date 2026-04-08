<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {DocumentFormType} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {CompanyDocument} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {SvelteComponentTyped} from 'svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import ConfirmationModal from 'Components/Company/Documents/ConfirmationDocument.svelte';
  import DocumentFormFields from 'Components/Company/Documents/DocumentFormFields.svelte';
  import type {Shareholder} from 'Store/companiesStore';
  import {
    selectedShareholder,
    selectedShareholderTags,
  } from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let formSubmit: Function;
  export let schema: ValidationSchema;

  export let documentData: CompanyDocument = {};
  export let selectedValues: Array<string> = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let date: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let toggleFormType: any;
  export let isOpen: boolean = false;
  export let isLoading: boolean = false;
  export let isValid: boolean = false;
  export let modalElement: SvelteComponentTyped;
  export let showShareholdersBar: boolean = false;

  let shareholders: Shareholder[] = [];

  let showDatetimeSelects: boolean = false;
  export let sendNotification: boolean = true;
  const modalTitle =
    Object.keys(documentData).length !== 0
      ? 'Update document'
      : 'Upload document';

  const internalFormSubmit = (event: CustomEvent) => {
    formSubmit(event);
  };

  const closeModal = (state: boolean): void => {
    isOpen = state;
    modalElement.toggleNoScroll();
    selectedShareholder.set([]);
    selectedShareholderTags.set([]);
  };
</script>

<Form
  validationSchema={schema}
  groupData
  data-testid="upload-doc-form"
  on:submit={internalFormSubmit}
>
  <Modal
    centered
    large
    {isOpen}
    close={() => closeModal(false)}
    id="updateDocModal"
    class="text-left"
    bind:this={modalElement}
  >
    <div slot="title">
      <h4 class="modal-title font-weight-bold" id="modalTitle">
        <span class="text-neutral" data-testid="modal-title">{modalTitle}</span>
      </h4>
    </div>
    <div slot="content">
      <DocumentFormFields
        {documentData}
        bind:date
        bind:selectedValues
        bind:showShareholdersBar
        bind:showDatetimeSelects
        bind:sendNotification
        bind:shareholders
      />
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link"
        on:click={() => closeModal(false)}>Cancel</button
      >
      {#if Object.keys(documentData).length !== 0}
        {#if documentData.status === 'scheduled'}
          <button
            type="submit"
            class="btn btn-primary"
            on:click={() => toggleFormType(DocumentFormType.SaveAndReschedule)}
            disabled={isLoading}>Update</button
          >
        {:else}
          <button
            type="submit"
            class="btn btn-link"
            on:click={() => toggleFormType(DocumentFormType.Save)}
            disabled={isValid}>Save as Draft</button
          >
          <ConfirmationModal
            hasDocument={true}
            scheduleDocument={false}
            {sendNotification}
            {toggleFormType}
            {isLoading}
          />
        {/if}
      {:else}
        <button
          type="submit"
          class="btn btn-link"
          on:click={() => toggleFormType(DocumentFormType.Draft)}
          disabled={isValid}>Save as Draft</button
        >
        <ConfirmationModal
          scheduleDocument={showDatetimeSelects}
          {sendNotification}
          {toggleFormType}
          {isLoading}
        />
      {/if}
    </div>
  </Modal>
</Form>
