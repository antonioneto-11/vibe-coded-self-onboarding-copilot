<script lang="ts">
  import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
  import PriceInput from './PriceInput.svelte';

  const currencies: string[] = $offeringDetailsStore.currencies;
</script>

<PriceInput
  id="primary_preset_amount"
  name="primary_preset_amount"
  label="Primary purchase option"
  description="This value is automatically selected when investor arrives on your invitation page"
  bind:value={$offeringDetailsStore.primary_preset_amount}
  data-testid="primary_preset_amount"
>
  <select
    slot="decoration"
    class="select-currency decoration"
    bind:value={$offeringDetailsStore.currency}
  >
    {#each currencies as currency}
      <option value={currency}>
        {currency}
      </option>
    {/each}
  </select>
</PriceInput>

<style lang="scss">
  :global(#primary_preset_amount) {
    border-left: 0;
    border-radius: 0 4px 4px 0;
  }

  .select-currency {
    align-self: flex-start;
  }
</style>
