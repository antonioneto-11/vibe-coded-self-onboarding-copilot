<script lang="ts">
  import {
    fetchInvestorOverview,
    type InvestorOverviewAttribute,
  } from 'Utility/deals/fetchInvestorOverview';
  import {SummaryCard} from 'Catalyst/components/SummaryCard';
  import {Card} from 'Catalyst/components/Card';
  import {formatTruncatedCurrency} from 'Utility/formatters/currency';
  import {setQuery} from 'Utility/query';

  export let dealId: number;

  $: investorOverviewQuery = setQuery(['investorOverview', dealId], () =>
    fetchInvestorOverview(dealId)
  );

  $: overviewAttributes = $investorOverviewQuery.data
    ? Object.entries($investorOverviewQuery.data)
        .filter(([key]) => key !== 'totals')
        .map(([key, value]) => ({key, ...(value as InvestorOverviewAttribute)}))
    : [];

  const formatTitle = (key: string): string => {
    return key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const STATUS_MAP = {
    paid_resign_agreement: {subStatus: 'resign_agreement', status: 'paid'},
    paid_waiting_aml_documents: {
      subStatus: 'waiting_aml_documents',
      status: 'paid',
    },
  };

  const getTableLink = (key: string): string => {
    const mapping = STATUS_MAP[key];
    if (mapping) {
      return `/v2/deals/${dealId}/investors?filter_sub_status=${mapping.subStatus}&filter_status=${mapping.status}`;
    }
    return `/v2/deals/${dealId}/investors?filter_status=${key}`;
  };

  const TITLE_MAP = {
    paid_resign_agreement: 'Resign Agreement',
    paid_waiting_aml_documents: 'AML Documents',
  };

  const mapTitle = (key: string): string => {
    return TITLE_MAP[key] || formatTitle(key);
  };

  const castPriority = (priority: string): 'high' | 'medium' | 'low' => {
    return priority as 'high' | 'medium' | 'low';
  };
</script>

{#if overviewAttributes.length > 0}
  <Card class="bg-[--palettes-info-25] outline-0 flex flex-col gap-3">
    <h3 class="text-[--palettes-slate-blue-700] text-lg font-normal">
      Investor Overview
    </h3>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {#each overviewAttributes as attr (attr.key)}
        <SummaryCard
          title={mapTitle(attr.key)}
          href={getTableLink(attr.key)}
          value={`${attr.count}`}
          valueLabel="Investors"
          annotations={[formatTruncatedCurrency(attr.amount)]}
          priority={castPriority(attr.priority)}
        />
      {/each}
    </div>
  </Card>
{/if}
