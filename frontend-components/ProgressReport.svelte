<script lang="ts">
  import {investorFunnel} from 'Utility/deals/progress/getInvestorFunnel';
  import type {ResponseData as ProgressResponseData} from 'Store/deals/progress/progressStore';
  import {createProgressReportStore} from 'Store/deals/progress/progressReportStore';
  import {getSummaryData} from 'Utility/deals/progress/summary';
  import {Card} from 'Catalyst/components/Card';
  import {formatTruncatedCurrency} from 'Utility/formatters/currency';
  import {setQuery} from 'Utility/query';

  export let dealId: number;

  $: funnelQuery = setQuery(
    ['investorFunnel', dealId],
    () => investorFunnel(dealId) as Promise<ProgressResponseData | null>
  );

  $: summaryQuery = setQuery(['progressSummary', dealId], () =>
    getSummaryData(dealId)
  );

  $: progressReport = createProgressReportStore(funnelQuery, summaryQuery);
</script>

{#if $progressReport.hasData}
  <Card class="bg-[--palettes-info-25] outline-0 flex flex-col gap-3">
    <h3 class="text-[--palettes-slate-blue-700] text-lg font-normal">
      Progress report
    </h3>
    <Card href={`/deals/${dealId}/progress`}>
      <div
        class="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[--palettes-slate-blue-200]"
      >
        <div class="flex flex-col gap-1 py-3 md:py-0 md:pr-6">
          <span class="text-sm font-medium text-[--palettes-neutral-500]">
            In funnel
          </span>
          <span class="text-lg font-semibold text-[--palettes-neutral-700]">
            {formatTruncatedCurrency($progressReport.funnelAmount)}
          </span>
          <span class="text-sm text-[--palettes-neutral-500]">
            <span class="font-medium">
              {$progressReport.funnelInvestorCount.toLocaleString()}
            </span>
            Investor{$progressReport.funnelInvestorCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div class="flex flex-col gap-1 py-3 md:py-0 md:px-6">
          <span class="text-sm font-medium text-[--palettes-neutral-500]">
            Raised
          </span>
          <span class="text-lg font-semibold text-[--palettes-neutral-700]">
            {formatTruncatedCurrency($progressReport.raisedAmount)}
          </span>
          <span class="text-sm text-[--palettes-neutral-500]">
            <span class="font-medium">
              {$progressReport.raisedInvestmentCount.toLocaleString()}
            </span>
            Investment{$progressReport.raisedInvestmentCount !== 1 ? 's' : ''}
          </span>
        </div>
        <div class="flex flex-col gap-1 py-3 md:py-0 md:pl-6">
          <span class="text-sm font-medium text-[--palettes-neutral-500]"
            >Withdrawn</span
          >
          <span class="text-lg font-semibold text-[--palettes-neutral-700]">
            {formatTruncatedCurrency($progressReport.withdrawnAmount)}
          </span>
          <span class="text-sm text-[--palettes-neutral-500]">
            <span class="font-medium">
              {formatTruncatedCurrency($progressReport.withdrawableAmount)}
            </span>
            Withdrawable
          </span>
        </div>
      </div>
    </Card>
  </Card>
{/if}
