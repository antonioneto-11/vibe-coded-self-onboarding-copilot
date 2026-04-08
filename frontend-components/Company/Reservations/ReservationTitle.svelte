<script lang="ts">
  import ExportActions from 'Components/Common/DataTable/ExportActions.svelte';
  import {selectedContactStore} from 'Store/company/contactStore';
  import {exportContacts} from 'Utility/companies/reservations/reservationUtility';
  import Spinner from 'Components/Common/Spinner.svelte';

  let loading = false;

  const exportFunction = async (
    type: string,
    filtered: boolean,
    labels: {label: string; key: string}[],
    keys: string[]
  ) => {
    loading = true;
    await exportContacts(type, filtered, labels, keys);
    loading = false;
  };
</script>

<div class="group-title">
  <div class="content-tab-header" data-testid="content-tab-header">
    <div class="header-container" data-testid="content-tab-container">
      <h2 class="title" data-testid="title">Reservations</h2>
      <div class="buttons-container" data-testid="buttons-container">
        {#if loading}
          <Spinner size="sm" />
        {:else}
          <ExportActions
            {exportFunction}
            selectionStore={selectedContactStore}
          />
        {/if}
      </div>
    </div>
  </div>
</div>

<style lang="scss">
  .group-title {
    padding-bottom: 1.25rem;
    border-bottom: 0.065rem solid #eaecf0;
  }

  .header-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    @media screen and (min-width: 576px) {
      flex-direction: row;
    }
  }
</style>
