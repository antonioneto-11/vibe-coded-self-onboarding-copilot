<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {Card} from 'Catalyst/components/Card';
  import type {DividendRound} from 'Utility/enterprises/dividends/types';
  import {
    statusBadge,
    formatCurrency,
    formatDate,
  } from 'Utility/dividends/formatting';

  export let round: DividendRound;
</script>

<Card elevation={1}>
  <div class="flex justify-between items-start gap-4 p-2">
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-3 mb-1">
        <h2 class="text-xl font-semibold text-neutral-900 m-0">
          {round.title}
        </h2>
        {#if statusBadge[round.status]}
          <Badge
            label={statusBadge[round.status].label}
            semantic={statusBadge[round.status].semantic}
            size="md"
          />
        {/if}
      </div>
      <p class="text-sm text-neutral-500 m-0">
        {round.currency.toUpperCase()}
        {#if round.payment_date}
          · Payment Date: {formatDate(round.payment_date)}
        {/if}
        · Total: {formatCurrency(round.total_amount_cents)}
      </p>
      {#if round.description}
        <p class="text-sm text-neutral-600 mt-2 mb-0">{round.description}</p>
      {/if}
    </div>
    <div class="flex-shrink-0 flex gap-2">
      <slot name="actions" />
    </div>
  </div>
</Card>
