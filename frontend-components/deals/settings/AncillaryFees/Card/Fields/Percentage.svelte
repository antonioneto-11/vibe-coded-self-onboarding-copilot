<script lang="ts">
  import PercentageFee from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/PercentageFee.svelte';
  import MaximumFee from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/MaximumFee.svelte';
  import TransactionThreshold from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/TransactionThreshold.svelte';
  import MessageToClient from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/MessageToClient.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let feePercentage: number;
  export let feeMaximum: string;
  export let transactionThreshold: string;
  export let messageToClient: string;
  export let visitorActionNoun: string;
</script>

<div class:unified-nav={$newStyleStore} data-testid="percentage-fee-fields">
  <PercentageFee bind:feePercentage label="Percentage fee" />

  <MaximumFee bind:feeMaximum />

  <TransactionThreshold bind:transactionThreshold {visitorActionNoun} />

  <div class:unified-nav-message-to-client={$newStyleStore}>
    <MessageToClient bind:messageToClient />
  </div>
</div>

<style>
  .unified-nav-message-to-client {
    & :global(.form-group) {
      margin-bottom: 0;
    }
  }
  .unified-nav {
    & :global(input) {
      width: 100%;
      position: relative;
      box-shadow: 0rem 0.0625rem 0.125rem rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
      background-color: #fff;
      border: 0.0625rem solid #d0d5dd;
      box-sizing: border-box;
      overflow: hidden;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;
      padding: 0.5rem 0.75rem;
      text-align: left;
      font-size: 1rem;
      color: #667085;
    }

    & :global(textarea) {
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
      background-color: #fff;
      border: 1px solid #d0d5dd;
      padding: 0.625rem 0.875rem;
      text-align: left;
      font-size: 1rem;
      color: #667085;
    }

    & :global(label) {
      position: relative;
      font-size: 0.875rem;
      line-height: 1.25rem;
      font-weight: 500;
      color: #344054;
      text-align: left;
      text-shadow:
        0rem 0.0625rem 0.125rem rgba(16, 24, 40, 0.05),
        0rem 0rem 0rem 0.25rem #eaf5f4;
    }
  }
</style>
