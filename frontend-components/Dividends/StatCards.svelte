<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import type {DividendRound} from 'Utility/enterprises/dividends/types';
  import {formatCurrency} from 'Utility/dividends/formatting';

  export let round: DividendRound;

  $: totalPayments =
    round.payments_pending +
    round.payments_processing +
    round.payments_posted +
    round.payments_failed +
    round.payments_cancelled +
    round.payments_returned;

  $: cards = [
    {
      label: 'Total Payments',
      borderColor: '',
      count: totalPayments,
      amount: round.total_amount_cents,
    },
    {
      label: 'Posted',
      borderColor: 'var(--palettes-success-500, #1f8660)',
      count: round.payments_posted,
      amount: null,
    },
    {
      label: 'Failed',
      borderColor: 'var(--palettes-error-500, #cf484c)',
      count: round.payments_failed,
      amount: null,
    },
    {
      label: 'Offline',
      borderColor: 'var(--palettes-brand-color-500, #00857c)',
      count: round.payments_offline,
      amount: null,
    },
  ];
</script>

<div class="grid grid-cols-4 gap-3 max-md:grid-cols-2">
  {#each cards as card}
    <Card elevation={1}>
      <div
        class="flex flex-col items-center p-4 gap-1"
        style={card.borderColor
          ? `border-left: 3px solid ${card.borderColor}`
          : ''}
      >
        <span
          class="text-xs font-medium uppercase tracking-wider text-neutral-500"
          >{card.label}</span
        >
        <span class="text-2xl font-semibold text-neutral-900">{card.count}</span
        >
        {#if card.amount !== null}
          <span class="text-xs text-neutral-400"
            >{formatCurrency(card.amount)}</span
          >
        {/if}
      </div>
    </Card>
  {/each}
</div>
