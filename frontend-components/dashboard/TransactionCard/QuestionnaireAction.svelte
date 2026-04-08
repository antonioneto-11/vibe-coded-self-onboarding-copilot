<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';

  import StateBox, {State} from 'Ui/StateBox.svelte';
  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import QuestionIcon from '../icons/QuestionIcon.svelte';

  export let transaction: Transaction;

  const buttonText = transaction.state === 'started' ? 'Start' : 'Resume';
  const buttonUrl = `/ibex/members/${transaction.id}/resume`;
</script>

{#if transaction.state === 'started' || transaction.state === 'questionnaire'}
  <ActiveStateBox
    title="Questionnaire"
    description="Enter your information to get started"
    mobileDescription="Get started"
    stage={1}
    {buttonText}
    {buttonUrl}
  >
    <QuestionIcon slot="stateIcon" />
  </ActiveStateBox>
{:else}
  <StateBox title="Questionnaire" state={State.Active}>
    <QuestionIcon />
  </StateBox>
{/if}
