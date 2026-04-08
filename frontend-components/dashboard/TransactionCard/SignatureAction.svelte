<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';

  import StateBox, {State} from 'Ui/StateBox.svelte';
  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import SignContractIcon from '../icons/SignContractIcon.svelte';

  export let transaction: Transaction;

  const isInactive =
    transaction.state === 'started' || transaction.state === 'questionnaire';
  const state = isInactive ? State.Default : State.Active;
  const buttonUrl = `/ibex/members/${transaction.id}/resume`;
</script>

{#if transaction.state === 'signature'}
  <ActiveStateBox
    title="Signature"
    description="Review and confirm the transaction agreement"
    mobileDescription="Sign the purchase agreement"
    buttonText="Resume"
    stage={2}
    {buttonUrl}
  >
    <SignContractIcon slot="stateIcon" />
  </ActiveStateBox>
{:else}
  <StateBox title="Signature" {state}>
    <SignContractIcon />
  </StateBox>
{/if}
