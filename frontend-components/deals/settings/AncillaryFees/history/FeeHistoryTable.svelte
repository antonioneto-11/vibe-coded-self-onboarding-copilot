<script lang="ts">
  import type {AncillaryFee} from 'Utility/deals/settings/AncillaryFees';
  import FeeHistoryRow from './FeeHistoryRow.svelte';

  export let fees: AncillaryFee[] = [];
</script>

<table class="table" data-testid="feeHistoryTable">
  <thead>
    <tr>
      <th>Fee %</th>
      <th>Flat Fee</th>
      <th>Threshold</th>
      <th>Max Fee</th>
      <th>Message</th>
      <th>Created</th>
    </tr>
  </thead>
  <tbody>
    {#each fees as fee}
      <FeeHistoryRow {fee} />
    {/each}
  </tbody>
</table>

<style>
  th {
    white-space: nowrap;
    border-top: none;
  }
</style>
