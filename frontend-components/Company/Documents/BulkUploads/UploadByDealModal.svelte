<script lang="ts">
  import Select from 'Components/Common/Form/Select.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {companyBulkUploadsStore} from 'Store/engage/issuer/CompanyBulkUploadsStore';
  import {companyDealsStore} from 'Store/engage/issuer/CompanyDealsStore';
  import type {SvelteComponentTyped} from 'svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import DownloadIcon from 'Components/Common/icons/DownloadFile.svelte';

  export let newLayout: boolean = false;

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;
  let selectedDeal: string = '';
  const formData: FormData = new FormData();

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const exportFile = (csv: string) => {
    const exportLink = document.createElement('a');
    exportLink.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
    exportLink.download = 'reference_file_by_deal.csv';
    exportLink.click();
  };

  const onSubmit = async () => {
    formData.append('dealId', selectedDeal);
    const csv = await companyBulkUploadsStore.exportReferenceByDeal(formData);
    exportFile(csv);
    toggleModal(false);
  };
</script>

<button
  type="button"
  class="btn btn-outline-primary export-by-deal"
  on:click={() => toggleModal(true)}
  data-testid="upload-by-deal-button"
  class:new-layout={newLayout}
>
  {#if newLayout}
    <DownloadIcon />
  {/if}
  {newLayout ? 'Investor reference file' : 'By Deal'}
</button>

<Form data-testid="deal-form" groupData on:submit={onSubmit}>
  <Modal
    centered
    large
    {isOpen}
    close={() => toggleModal(false)}
    id="uploadByDealModal"
    class="text-left"
    bind:this={modalEl}
  >
    <div slot="title">
      <h4 class="modal-title font-weight-bold" id="modalTitle">
        <span class="text-neutral"
          >Which deal you want a reference file for?</span
        >
      </h4>
    </div>
    <div slot="content">
      <div class="form-group" data-testid="select-deal">
        <Select
          name="company_document[dealId]"
          placeholder="Select a deal..."
          items={$companyDealsStore}
          labelField="title"
          valueField="id"
          bind:value={selectedDeal}
          required
        />
      </div>
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link"
        on:click={() => toggleModal(false)}>Cancel</button
      >
      <button type="submit" class="btn btn-primary">Get File</button>
    </div>
  </Modal>
</Form>

<style lang="postcss">
  .export-by-deal {
    width: 100%;

    & :global(svg) {
      margin-right: 0.5rem;
    }

    @media screen and (min-width: 768px) {
      width: unset;
    }
  }

  .new-layout {
    font-weight: 500;
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 0.75rem 1.25rem;
    width: 100%;
    height: 3rem;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    flex: auto;
    order: 0;
    flex-grow: 1;
    line-height: 1.5rem;
    color: #344054;

    &:hover {
      background: #2e9990;
      border: 1px solid #1c5c56;
      color: #ffffff;

      & :global(path) {
        stroke: #ffffff;
      }
    }
  }
</style>
