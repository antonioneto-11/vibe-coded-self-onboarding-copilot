<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';

  import StateBox, {State} from 'Ui/StateBox.svelte';
  import ActiveStateBox from 'Ui/ActiveStateBox.svelte';
  import PaymentIcon from '../icons/PaymentIcon.svelte';

  export let transaction: Transaction;

  const active =
    transaction.state === 'document' || transaction.state === 'waiting';
  const paymentEnabled = transaction.paymentsEnabled;
  const activeState = active ? State.Active : State.Default;
  const state = paymentEnabled ? activeState : State.Disabled;
  const buttonUrl = `/ibex/members/${transaction.id}/payment`;

  const paymentStates = ['payment', 'payment_pending'];
  const noPaymentDesc = 'Submit payment through available methods';
  const pendingPaymentDesc = 'Your payment is in progress';
  const mobileNoPaymentDesc = 'Submit payment';
  const mobilePendingPaymentDesc = 'Payment in progress';

  const showPaymentState = paymentStates.includes(transaction.state);
  const pendingPayment = transaction.state === 'payment_pending';
  const description = pendingPayment ? pendingPaymentDesc : noPaymentDesc;
  const mobileDescription = pendingPayment
    ? mobilePendingPaymentDesc
    : mobileNoPaymentDesc;
  const buttonText = pendingPayment ? 'Review' : 'Resume';
</script>

{#if showPaymentState}
  <ActiveStateBox
    title="Payment"
    {description}
    {mobileDescription}
    stage={3}
    {buttonText}
    {buttonUrl}
  >
    <PaymentIcon slot="stateIcon" />
  </ActiveStateBox>
{:else}
  <StateBox title="Payment" {state}>
    <PaymentIcon />
  </StateBox>
{/if}
