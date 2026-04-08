<script lang="ts">
  import type {PrePayoutExport} from 'Types/ExportObject/types';

  import {humanShortDate} from 'Utility/formatters/dates';

  export let exportObjects: PrePayoutExport[];
</script>

<div data-testid="payout-exports-list">
  {#each exportObjects as exportObject, index}
    <div class="export-object">
      <a href={exportObject.link} data-testid="export-object-{index}">
        {humanShortDate(exportObject.createdAt)}
      </a>
    </div>
  {/each}
</div>

<style lang="postcss">
  .export-object {
    margin-top: 0.5rem;
  }
</style>
