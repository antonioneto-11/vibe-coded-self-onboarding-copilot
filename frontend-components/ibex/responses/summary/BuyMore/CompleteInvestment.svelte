<script lang="ts">
  import getResumeUrl from 'Utility/ibex/responses/summary/getResumeUrl';
  import type {Transaction as Purchase} from 'Store/InvestorDashboardStore';
  import type {Summary} from 'Types/SummaryPage/summary';
  import type {Investor} from 'Types/SummaryPage/investor';
  import SummaryBox from 'Components/ibex/responses/summary/BuyMore/SummaryBox.svelte';

  export let summary: Summary;
  export let investor: Investor;
  export let purchase: Purchase;

  const completeInvestmentUrl = getResumeUrl(
    investor.subscriptionId,
    purchase.state
  );
</script>

<SummaryBox
  boxTestId="complete-investment-section"
  title="Complete your investment"
  description="You're almost done! Click the button below to finalize your investment in {summary.companyName}."
>
  <a
    slot="button"
    class="btn btn-primary"
    href={completeInvestmentUrl}
    data-testId="complete-investment-link">Complete investment</a
  >
</SummaryBox>

<style lang="scss">
  .btn {
    width: 100%;
    padding: 10px 16px;
    font-size: 0.875rem;
    font-weight: 500;
  }
</style>
