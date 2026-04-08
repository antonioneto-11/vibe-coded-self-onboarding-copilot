<script lang="ts">
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import {
    submitShareTransfer,
    ShareTransferSchema,
  } from 'Utility/companies/engage/shareholderActions';
  import ActionModal from 'Components/Engage/ShareholderActions/ActionModal.svelte';

  let listedName: string = '';
  let documents: FileList;
  let numberOfShares: string = '';
  let isDataComplete: boolean = false;
  const transferShareLetterLink: string =
    'https://drive.google.com/file/d/1Aq7Jlqh5ldS-Dy-kV4soSUdD9pcsqcLz/view';

  const onSubmit = async (): Promise<void> => {
    await submitShareTransfer(listedName, numberOfShares, documents);
  };

  $: {
    if (listedName && numberOfShares && documents) {
      isDataComplete = true;
    } else {
      isDataComplete = false;
    }
  }
</script>

<ActionModal
  id="share-transfer"
  submitForm={onSubmit}
  validationSchema={ShareTransferSchema}
  reset={() => {
    listedName = '';
    numberOfShares = '';
  }}
  buttonText="Share Transfer"
  modalTitle="Share Transfer"
  modalText="Please note that if you have investments across multiple accounts,
          the transfer agent will reach out for confirmation (e.g., individual,
          joint and corporation)"
  {isDataComplete}
>
  <div slot="contentSlot">
    <div class="form-row">
      <div class="form-label">
        Listed Name on the Account
        <span>*</span>
      </div>
      <div class="form-field">
        <Input
          name="shareholder.listed_name"
          type="text"
          placeholder="Name"
          bind:value={listedName}
          newLayout
        />
      </div>
    </div>
    <div class="form-row">
      <div class="form-label">
        Number of Shares Being Transferred
        <span>*</span>
      </div>
      <div class="form-field">
        <Input
          name="shareholder.number_of_shares"
          type="text"
          placeholder="Shares"
          bind:value={numberOfShares}
          newLayout
        />
        <span class="help-text"
          >Please complete the following form and provide it to the transfer
          agent:</span
        >
        <a
          class="help-text transfer-share-link"
          href={transferShareLetterLink}
          target="_blank"
          data-testid="transfer-share-link">Share Transfer Letter</a
        >
      </div>
    </div>
    <div class="form-row request-document">
      <div class="form-label">
        Document
        <span>*</span>
      </div>
      <FileInput
        name="shareholder.request_documents"
        bind:files={documents}
        allowMultipleFiles={true}
      />
    </div>
  </div>
</ActionModal>

<style lang="postcss">
  .form-row {
    display: flex;
    flex-direction: column;
    margin-bottom: 1rem;

    & :global(.form-group) {
      margin-bottom: 0.5rem;
    }
  }

  .form-label {
    color: #344054;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
    max-width: 17.5rem;
    flex: 1;

    & span {
      color: #c20000;
    }
  }

  .help-text {
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
  }

  .transfer-share-link {
    display: block;
    font-weight: 500;

    &:hover {
      text-decoration: underline;
    }
  }

  .request-document {
    & :global(.custom-file-label) {
      color: #667085;
      border: 0.065rem solid #d0d5dd;
      box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
      font-size: 0.875rem;
    }
  }
</style>
