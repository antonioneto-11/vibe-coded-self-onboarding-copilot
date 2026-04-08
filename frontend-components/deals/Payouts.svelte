<script lang="ts">
  import type {PrePayoutExport} from 'Types/ExportObject/types';

  import List from 'Components/deals/payouts/List.svelte';

  export let backUrl: string;
  export let exportObjects: PrePayoutExport[];
</script>

<div class="container" data-testid="payout-exports">
  <div class="header">
    <h3 class="heading">Payouts</h3>
    <div>
      <a
        href={backUrl}
        class="btn btn-outline-primary"
        data-testid="payout-exports-back-link"
      >
        Back to Deal
      </a>
    </div>
  </div>
  <hr />

  {#if exportObjects.length}
    <List {exportObjects} />
  {:else}
    <p data-testid="payout-exports-no-payouts">No payouts</p>
  {/if}
</div>

<style lang="postcss">
  .header {
    display: flex;
    justify-content: space-between;
    margin-top: 2rem;
  }

  .heading {
    margin: 0;
    font-weight: normal;
  }
</style>
