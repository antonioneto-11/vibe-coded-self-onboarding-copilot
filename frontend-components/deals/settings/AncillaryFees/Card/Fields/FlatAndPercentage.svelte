<script lang="ts">
  import Plus from 'Components/Common/icons/PlusIcon.svelte';
  import FlatFee from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/FlatFee.svelte';
  import PercentageFee from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/PercentageFee.svelte';
  import MaximumFee from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/MaximumFee.svelte';
  import TransactionThreshold from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/TransactionThreshold.svelte';
  import MessageToClient from 'Components/deals/settings/AncillaryFees/Card/Fields/Inputs/MessageToClient.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let feePercentage: number;
  export let flatFee: string;
  export let feeMaximum: string;
  export let transactionThreshold: string;
  export let messageToClient: string;
  export let visitorActionNoun: string;

  const plusIconColor = $newStyleStore ? '#98A2B3' : '#1D2939';
</script>

<div
  class:unified-nav={$newStyleStore}
  data-testid="flat-and-percentage-fee-fields"
>
  <div class="flat-and-percentage-wrapper">
    <div class="flat-and-percentage-input">
      <FlatFee bind:flatFee label="Flat fee" />
    </div>

    <div class="plus-icon">
      <Plus stroke={plusIconColor} />
    </div>

    <div class="flat-and-percentage-input">
      <PercentageFee bind:feePercentage label="Percentage fee" />
    </div>
  </div>

  <p
    class={$newStyleStore
      ? 'unified-nav-flat-and-percentage-fee-hint'
      : 'flat-and-percentage-fee-hint'}
    data-testid="flat-and-percentage-fee-hint"
  >
    The total fee per {visitorActionNoun} would be flat fee + percentage fee.
  </p>

  <MaximumFee bind:feeMaximum />

  <TransactionThreshold bind:transactionThreshold {visitorActionNoun} />

  <div class:unified-nav-message-to-client={$newStyleStore}>
    <MessageToClient bind:messageToClient />
  </div>
</div>

<style lang="postcss">
  .unified-nav-message-to-client {
    & :global(.form-group) {
      margin-bottom: 0;
    }
  }

  .unified-nav-flat-and-percentage-fee-hint {
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    margin-top: -1rem;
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

  .flat-and-percentage-wrapper {
    display: flex;
    flex-flow: row wrap;
    flex-grow: 1;
    margin-top: 1.5rem;
  }

  .flat-and-percentage-input {
    width: 47.5%;
  }

  .plus-icon {
    display: flex;
    justify-content: center;
    align-items: center;

    height: 2.375rem;
    width: 5%;
    align-self: flex-end;
    margin-bottom: 1.5rem;
  }

  .flat-and-percentage-fee-hint {
    font-size: smaller;
    margin-top: -0.5rem;
  }

  @media screen and (max-width: 400px) {
    .flat-and-percentage-wrapper {
      flex-direction: column;
    }

    .flat-and-percentage-input {
      width: 100%;
    }

    .plus-icon {
      justify-content: flex-start;
      width: 100%;
      margin-bottom: 0;
      margin-top: -1rem;

      & :global(svg) {
        height: 1.5rem;
        width: 1.5rem;
      }
    }
  }
</style>
