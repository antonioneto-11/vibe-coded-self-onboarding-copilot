<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';

  import StateBox, {State} from 'Ui/StateBox.svelte';
  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import UploadFileIcon from '../icons/UploadFileIcon.svelte';

  export let transaction: Transaction;

  const active = transaction.state === 'waiting';
  const state = active ? State.Active : State.Default;
</script>

{#if transaction.state === 'document'}
  <ActiveStateBox
    title="Documents"
    description="Upload documents required for approval"
    mobileDescription="Upload required documents"
    buttonText="Resume"
    stage={4}
    buttonUrl={transaction.documentsSectionUrl}
  >
    <UploadFileIcon slot="stateIcon" />
  </ActiveStateBox>
{:else}
  <StateBox title="Documents" {state}>
    <UploadFileIcon />
  </StateBox>
{/if}
