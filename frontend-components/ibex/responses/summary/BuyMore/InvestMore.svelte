<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import type {Summary} from 'Types/SummaryPage/summary';

  import {reinvest} from 'Utility/ibex/responses/summary/Reinvest';
  import SummaryBox from 'Components/ibex/responses/summary/BuyMore/SummaryBox.svelte';

  export let summary: Summary;

  const createNewInvestment = async () => {
    try {
      const response = await reinvest(summary.dealId, summary.investorId);

      if (response.message === 'success') {
        window.location = response.path;
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  };
</script>

<SummaryBox
  boxTestId="invest-more-section"
  title="Invest more"
  description="Ready to reinvest? Click the button below to add to your investment in {summary.companyName}."
>
  <button slot="button" class="btn btn-primary" on:click={createNewInvestment}>
    Invest again
  </button>
</SummaryBox>

<style lang="scss">
  .btn {
    width: 100%;
    padding: 10px 16px;
    font-size: 0.875rem;
    font-weight: 500;
  }
</style>
