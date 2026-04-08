<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';

  import QuestionnaireAction from './QuestionnaireAction.svelte';
  import SignatureAction from './SignatureAction.svelte';
  import PaymentAction from './PaymentAction.svelte';
  import UploadFileAction from './UploadFileAction.svelte';
  import AcceptanceAction from './AcceptanceAction.svelte';
  import CompleteAction from './CompleteAction.svelte';

  export let transaction: Transaction;
</script>

<div class="transaction-card-actions">
  {#if transaction.state === 'accepted'}
    <CompleteAction {transaction} />
  {:else}
    <QuestionnaireAction {transaction} />
    <SignatureAction {transaction} />
    <PaymentAction {transaction} />
    <UploadFileAction {transaction} />
    <AcceptanceAction {transaction} />
  {/if}
</div>

<style>
  .transaction-card-actions {
    display: flex;
    gap: 0.5rem;
    min-height: 4rem;
  }
</style>
