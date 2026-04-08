<script lang="ts">
  import {jobId} from 'Store/deals/investors/ai/InvestmentApprovalStore';
  import Spinner from 'Components/Common/Spinner.svelte';
</script>

<div class="flex flex-col items-center justify-center py-8">
  <Spinner />
  <p class="text-sm text-gray-500 mt-4">
    {$jobId ? 'Processing AI approval request...' : 'Starting AI approval...'}
  </p>
  {#if $jobId}
    <p class="text-xs text-gray-400 mt-2">Job ID: {$jobId}</p>
  {/if}
</div>
