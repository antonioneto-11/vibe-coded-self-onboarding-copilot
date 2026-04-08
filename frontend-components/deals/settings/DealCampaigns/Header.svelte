<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {formCendDateStore} from 'Store/deals/settings/DealCampaigns/formCendDateStore';
  import {formCFilingDateStore} from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';
  import FormCEndDate from './FormCEndDate.svelte';
  import FormCFilingDate from './FormCFilingDate.svelte';
  import {isFormCFilingDateModalOpen} from './stores';

  export let createCampaignHref = '';
  export let closingCampaignsOnly = false;

  const createButtonText = closingCampaignsOnly
    ? 'Create new closing'
    : 'Create Campaign';

  const closeformCFilingDateModal = () => {
    isFormCFilingDateModalOpen.set(false);
  };

  const handleCreate = event => {
    if (
      $formCFilingDateStore.isFormCFilingDateAvailable &&
      !$formCFilingDateStore.formCFilingDate
    ) {
      event.preventDefault();
      isFormCFilingDateModalOpen.set(true);
    }
  };
</script>

<Modal
  centered
  isOpen={$isFormCFilingDateModalOpen}
  close={closeformCFilingDateModal}
>
  <div slot="title" class="font-weight-bold">Form C Filing Date required</div>
  <div slot="content">
    <div>
      The Form C Filing Date is required to schedule any closings. Please set
      the filing date before continuing.
    </div>
    <div class="mt-2 text-right">
      <button class="btn btn-primary" on:click={closeformCFilingDateModal}>
        Close
      </button>
    </div>
  </div>
</Modal>
<h3 class="heading">Campaigns</h3>
<p class="description">
  Use campaigns to communicate important updates about your deal
</p>
<div class="separator" />
<div class="actions">
  <a
    class="button"
    href={createCampaignHref}
    data-testid="create-campaign-button"
    on:click={handleCreate}
  >
    <i class="fas fa-plus" />
    <span>{createButtonText}</span>
  </a>

  <div class="date-field-group">
    {#if $formCendDateStore.isFormCendDateAvailable}
      <FormCEndDate />
    {/if}
    {#if $formCFilingDateStore.isFormCFilingDateAvailable}
      <FormCFilingDate />
    {/if}
  </div>
</div>

<style>
  .heading {
    font-style: normal;
    font-weight: 500;
    font-size: 1.875rem;
    line-height: 1.2666666;
    color: #101828;
    margin: 0;
  }

  .description {
    font-style: normal;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5;
    color: #667085;
    margin: 0;
    margin-bottom: 1.25rem;
  }

  .separator {
    height: 1px;
    background-color: #eaecf0;
    margin-bottom: 1rem;
  }

  .button {
    display: inline-block;
    background: #2e9990;
    border: 1px solid #2e9990;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 4px;
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.4285714;
    color: #ffffff;
    margin-bottom: 1rem;
    padding: 0.625rem 1rem;

    & > * + * {
      margin-left: 0.5rem;
    }

    &:hover {
      filter: contrast(70%) brightness(125%);
    }
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }

  .date-field-group {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
