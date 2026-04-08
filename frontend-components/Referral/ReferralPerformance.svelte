<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';

  export let deals: Array<{
    dealName: string;
    clicks: number;
    conversions: number;
  }>;
</script>

{#if deals && deals.length > 0}
  <Card class="p-6 mb-8">
    <div class="flex items-center justify-start gap-2 mb-4">
      <Icon name="analytics" size="24dp" />
      <h3 class="text-xl font-semibold text-gray-700">Performance by Deal</h3>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-gray-200">
            <th
              class="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wide"
              >Deal</th
            >
            <th
              class="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wide"
              >Starts</th
            >
            <th
              class="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wide"
              >Completed</th
            >
            <th
              class="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase tracking-wide"
              >Rate</th
            >
          </tr>
        </thead>
        <tbody>
          {#each deals as deal}
            <tr class="border-b border-gray-100 last:border-b-0">
              <td class="py-4 px-4 text-sm text-gray-700">{deal.dealName}</td>
              <td class="py-4 px-4 text-sm text-gray-700">{deal.clicks}</td>
              <td class="py-4 px-4 text-sm text-gray-700">{deal.conversions}</td
              >
              <td class="py-4 px-4 text-sm text-gray-700">
                {deal.clicks > 0
                  ? ((deal.conversions / deal.clicks) * 100).toFixed(1)
                  : 0}%
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Card>
{/if}
