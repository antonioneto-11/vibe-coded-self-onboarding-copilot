<script lang="ts">
  import Input from 'Components/Common/Form/Input.svelte';
  import {
    AddressChangeSchema,
    submitAddressChange,
  } from 'Utility/companies/engage/shareholderActions';
  import ActionModal from 'Components/Engage/ShareholderActions/ActionModal.svelte';

  let oldAddress: string = '';
  let newAddress: string = '';
  let isDataComplete: boolean = false;

  const onSubmit = async (): Promise<void> => {
    await submitAddressChange(oldAddress, newAddress);
  };

  $: {
    if (oldAddress && newAddress) {
      isDataComplete = true;
    } else {
      isDataComplete = false;
    }
  }
</script>

<ActionModal
  id="address-change"
  submitForm={onSubmit}
  validationSchema={AddressChangeSchema}
  reset={() => {
    oldAddress = '';
    newAddress = '';
  }}
  buttonText="Address Change"
  modalTitle="Address Change"
  modalText="Please note that if you have investments across multiple accounts,
          transfer agent will reach you out for confirmation (e.g., individual,
          joint and corporation)"
  {isDataComplete}
>
  <div slot="contentSlot">
    <div class="form-row">
      <div class="form-label">
        What is your old address?
        <span>*</span>
      </div>
      <div class="form-field">
        <Input
          name="shareholder.old_address"
          type="text"
          placeholder="Old Address"
          bind:value={oldAddress}
          newLayout
        />
        <span class="help-text"
          >Example Format: 123 King Street, City, State/Province, Zip/Postal
          Code, Country</span
        >
      </div>
    </div>
    <div class="form-row">
      <div class="form-label">
        What is your new address?
        <span>*</span>
      </div>
      <div class="form-field">
        <Input
          name="shareholder.new_address"
          type="text"
          placeholder="New Address"
          bind:value={newAddress}
          newLayout
        />
        <span class="help-text"
          >Example Format: 123 King Street, City, State/Province, Zip/Postal
          Code, Country</span
        >
      </div>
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
</style>
