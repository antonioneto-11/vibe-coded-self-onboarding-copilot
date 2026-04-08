<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import Upload from './Upload.svelte';
  import Progress from './Progress.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import type {TabItem} from 'Store/companiesStore';
  import {ingestionsStore} from 'Store/engage/issuer/CompanyIngestionsStore';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import Details from './Details.svelte';
  import {documentsStore} from 'Store/engage/issuer/CompanyDocumentsStore';

  let formEl: SvelteComponentTyped;
  let modalEl: SvelteComponentTyped;
  export let isOpen: boolean = false;
  let isLoading: boolean = false;

  export let title: string = 'New Ingestion';

  const tabItems: Array<TabItem> = [
    {label: 'Upload', value: 'upload'},
    {label: 'Progress', value: 'progress'},
  ];

  let selectedTab = tabItems[0].value;

  $: (selectedTab, alertStore.clear());

  const toggleModal = async (state: boolean): Promise<void> => {
    formEl.resetErrors();
    isOpen = state;
    modalEl.toggleNoScroll();
    if (!state) {
      await documentsStore.getDocumentsResources();
    }
  };

  const formData: FormData = new FormData();

  ingestionsStore.getAllIngestions();

  const objectToFormData = (data: object): void => {
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    event.preventDefault();
    isLoading = true;
    objectToFormData(event.detail.data);
    if (event.detail.data.deal_id !== '') {
      try {
        await ingestionsStore.saveIngestion(formData);
        selectedTab = tabItems[1].value;
        alertStore.setAlert({
          type: 'success',
          message: 'Ingestion file upload successfully',
        });
      } catch (error) {
        selectedTab = tabItems[0].value;
        alertStore.setAlert({type: 'danger', message: error.message});
      }
    } else {
      alertStore.setAlert({
        type: 'danger',
        message: 'Select a deal is required',
      });
    }
    isLoading = false;
  };
</script>

<Form groupData on:submit={onSubmit} bind:this={formEl}>
  <Modal
    centered
    large
    bind:isOpen
    close={() => toggleModal(false)}
    id="newIngestionModal"
    class="text-left"
    bind:this={modalEl}
  >
    <div slot="title">
      <h4
        class="modal-title font-weight-bold"
        id="modalTitle"
        data-testid="modalTitle"
      >
        {title}
      </h4>
    </div>

    <div slot="content">
      <Tabs bind:activeTabValue={selectedTab} items={tabItems} />
      <div class="alert-container">
        <br />
        <LocalAlert />
      </div>
      {#if 'upload' === selectedTab}
        <Upload deals={$ingestionsStore.deals} />
      {:else if 'progress' === selectedTab}
        <Progress bind:activeTabValue={selectedTab} />
      {:else if 'details' === selectedTab}
        <Details bind:activeTabValue={selectedTab} />
      {/if}
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link"
        on:click={() => toggleModal(false)}>Cancel</button
      >
      {#if selectedTab === 'upload'}
        <Button label="Upload" class="btn-primary" {isLoading} />
      {/if}
    </div>
  </Modal>
</Form>
