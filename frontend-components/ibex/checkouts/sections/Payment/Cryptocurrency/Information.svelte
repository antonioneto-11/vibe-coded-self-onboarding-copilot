<script lang="ts">
  import {onMount} from 'svelte';
  import Field from 'Components/ibex/checkouts/sections/Payment/Wire/Field.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import {getFundingInstructions} from 'Store/payments/fundingInstructionsStore';
  import type {CryptocurrencyInstructions} from 'Types/payments/fundingInstructions';
  import {Cryptocurrency} from 'Types/payments/paymentMethod';

  export let isLoading: boolean = false;
  export let dealId: number;
  export let investorId: number;
  export let balance: string;
  export let currency: string;

  let instructions: CryptocurrencyInstructions;

  onMount(async () => {
    isLoading = true;
    instructions = await getFundingInstructions(
      dealId,
      investorId,
      Cryptocurrency
    );
    isLoading = false;
  });
</script>

{#if isLoading}
  <LoadingSpinner />
{:else}
  <div class="col-md-12 pl-0 pr-0">
    <Field name="amount" label="Amount" value={balance} {currency} />
  </div>

  <div class="col-md-12 pl-0 pr-0 last-field">
    <Field
      name="instructions"
      label="Instructions"
      multiline={true}
      value={instructions?.instructions}
    />
  </div>
{/if}

<style>
  .last-field {
    padding-bottom: 0.6rem;
  }
</style>
