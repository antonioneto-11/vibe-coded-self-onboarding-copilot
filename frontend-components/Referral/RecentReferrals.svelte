<script lang="ts">
  import {formatCurrency} from 'Utility/investmentSummary';
  import {formattedShortDate} from 'Utility/formattedDate';
  import {Card} from 'Catalyst/components/Card';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let recentConversions: Array<{
    dealName: string;
    investmentAmount: number;
    occurredAt: string;
  }>;
</script>

{#if recentConversions && recentConversions.length > 0}
  <Card class="p-6">
    <div class="flex items-center justify-start gap-2 mb-4">
      <Icon name="history" size="24dp" />
      <h3 class="text-xl font-semibold text-gray-700">Recent Referrals</h3>
    </div>
    <div class="space-y-3">
      {#each recentConversions as conversion}
        <div class="px-4 py-3">
          <div class="flex justify-between items-center">
            <div class="font-medium text-gray-700">
              {conversion.dealName}
            </div>
            <div class="font-medium text-grey-700">
              {formatCurrency(conversion.investmentAmount)}
            </div>
          </div>
          <div class="text-xs text-gray-500">
            {formattedShortDate(new Date(conversion.occurredAt))}
          </div>
        </div>
      {/each}
    </div>
  </Card>
{/if}
