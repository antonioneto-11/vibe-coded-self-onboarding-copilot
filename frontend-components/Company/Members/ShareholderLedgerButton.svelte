<script lang="ts">
  import LightDownload from 'Components/Common/icons/LightDownload.svelte';
  import {
    openLink,
    fetchUrl,
  } from 'Utility/companies/members/shareholderLedger';
  import {alerts} from 'Store/globalStore';

  const onClick = async () => {
    const response = await fetchUrl();
    if (response.shareholder_ledger_url) {
      openLink(response.shareholder_ledger_url);
    } else {
      alerts.add('danger', 'An error ocurred while fetching the report.');
    }
  };
</script>

<div class="mr-2">
  <button
    class="btn btn-outline-primary shareholder-ledger-export-button"
    data-testid="shareholder-ledger-button"
    type="button"
    on:click={() => onClick()}
  >
    <span class="mx-1">
      <LightDownload />
    </span>
    Shareholder Report
  </button>
</div>

<style lang="scss">
  .modal-text {
    padding: 2rem;
  }

  .shareholder-ledger-export-button {
    & :global(path) {
      stroke: var(--primary);
    }

    &:focus {
      & :global(path) {
        stroke: #fff;
      }
    }

    &:hover {
      & :global(path) {
        stroke: #fff;
      }
    }
  }
</style>
