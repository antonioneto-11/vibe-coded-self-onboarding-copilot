<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {Card} from 'Catalyst/components/Card';
  import InvestmentSummaryChart from './InvestmentSummaryChart.svelte';
  import type {InvestmentSummary} from 'Store/engageStore';
  import {Badge} from 'Catalyst/components/Badge';

  export let investmentSummary: InvestmentSummary | null = null;

  const baseMessage =
    "This chart shows the company's valuation history as reported by the issuer. The vertical lines indicate when you made an investment.";
  const closingMessage =
    'These are estimates and do not represent cash value. Investments are illiquid and cannot be traded on a public market.';
  const noticeMessage = `${baseMessage} ${closingMessage}`;
</script>

{#if investmentSummary}
  <CatalystApp>
    <div class="max-w-[58.75rem] mt-4 mx-auto">
      <SectionNotice
        semantic="info"
        title="Valuation Timeline"
        message={noticeMessage}
      />

      <Card class="mt-4">
        <Badge
          label="BETA"
          semantic="brand"
          size="xs"
          class="leading-none tracking-wide"
        />

        <InvestmentSummaryChart {investmentSummary} />
      </Card>
    </div>
  </CatalystApp>
{/if}
