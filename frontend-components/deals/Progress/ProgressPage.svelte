<script lang="ts">
  import type {Deal} from 'Utility/investorFlow/entity';
  import {dealId} from 'Store/deals/progress/progressStore';
  import InvestorFunnel from 'Components/deals/Progress/Sections/InvestorFunnel.svelte';
  import Summary from 'Components/deals/Progress/Sections/Summary.svelte';
  import IncomingPayments from 'Components/deals/Progress/Sections/IncomingPayments.svelte';
  import InFunnel from 'Components/deals/Progress/Sections/InFunnel.svelte';
  import DisbursementWrapper from 'Components/deals/Progress/Sections/Disbursement/Wrapper.svelte';
  import {isSignatory} from 'Store/deals/progress/progressStore';

  export let deal: Deal;
  export let signatory: boolean = false;
  export let disbursementRequestsEnabled: boolean = false;

  dealId.set(deal.id);
  isSignatory.set(signatory);
</script>

<div class="page-container" data-testid="progress-page">
  <div
    class="main-content row justify-content-md-center"
    data-testid="main-content"
  >
    {#if disbursementRequestsEnabled}
      <DisbursementWrapper />
    {/if}
    <div class="left-container px-0 pr-lg-4 col-12 col-lg-8">
      <div
        class="box-container row investor-funnel"
        data-testid="investor-funnel-wrapper"
      >
        <InvestorFunnel />
      </div>
      <div
        class="box-container row incoming-payments"
        data-testid="incoming-payments"
      >
        <IncomingPayments />
      </div>
    </div>
    <div class="right-container px-0 col-12 col-lg-4">
      <div class="in-funnel box-container">
        <InFunnel />
      </div>
      <div class="box-container" data-testid="summary-section">
        <Summary />
      </div>
    </div>
  </div>
</div>

<style lang="scss">
  .page-container {
    height: 100%;
    width: 100%;
    background-color: #ecf1fb;
    padding: 1.5rem;
    display: flex;
    justify-content: center;
  }

  .main-content {
    max-width: 65rem;
    padding: 1.5rem;
    border-radius: 1.5rem 1.5rem 1.5rem 1.5rem;
    background: #ffffff;
    display: flex;
    width: 100%;
  }

  .left-container {
    container-type: inline-size;
    container-name: left-container;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .right-container {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    flex: 1;
  }

  .box-container {
    border-radius: 1rem;
    border: 1px solid #f1f1f1;
    background: #ffffff;
    box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
    padding: 1.5rem;
    display: flex;
    width: 100%;
    height: fit-content;
  }

  @container left-container (max-width: 490px) {
    .investor-funnel {
      padding-right: 0.5rem;
    }
  }

  .incoming-payments {
    height: min-content;
    margin-left: 0;
    margin-top: 1.5rem;

    & :global(.layercake-layout-html) {
      position: relative !important;
    }
  }

  .investor-funnel {
    min-height: 17rem;
    margin-left: 0;
    padding-bottom: 1.5rem;
  }

  .in-funnel {
    display: flex;
    min-width: 10rem;
    min-height: 5rem;
    width: 100%;
    height: auto;
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
  }

  @media (max-width: 992px) {
    .in-funnel {
      margin-top: 1.5rem;
    }
  }
</style>
