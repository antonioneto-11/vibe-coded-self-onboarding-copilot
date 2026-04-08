<script lang="ts">
  import DollarInput from 'Components/Common/Form/DollarInput.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let transactionThreshold: string;
  export let visitorActionNoun: string;
</script>

<div class:unified-nav={$newStyleStore} class="form-group">
  <DollarInput
    bind:maskedValue={transactionThreshold}
    name="transaction_threshold_dollars"
    label="Fee exemption threshold (optional)"
    helpText="No fee will be applied if the {visitorActionNoun} amount meets or exceeds this threshold."
  />
</div>

<style>
  .unified-nav {
    & :global(small) {
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: #667085;
    }
  }
</style>
