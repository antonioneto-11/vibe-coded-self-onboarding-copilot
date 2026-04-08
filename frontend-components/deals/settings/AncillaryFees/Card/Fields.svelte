<script lang="ts">
  import FlatFields from 'Components/deals/settings/AncillaryFees/Card/Fields/Flat.svelte';
  import PercentageFields from 'Components/deals/settings/AncillaryFees/Card/Fields/Percentage.svelte';
  import FlatAndPercentageFields from 'Components/deals/settings/AncillaryFees/Card/Fields/FlatAndPercentage.svelte';

  import {FeeType} from 'Utility/deals/settings/AncillaryFees';

  export let feeType: FeeType;
  export let feePercentage: number;
  export let flatFee: string;
  export let transactionThreshold: string;
  export let feeMaximum: string;
  export let messageToClient: string;
  export let visitorActionNoun: string;

  $: isFlat = feeType === FeeType.Flat;
  $: isPercentage = feeType === FeeType.Percentage;
  $: isFlatAndPercentage = feeType === FeeType.FlatAndPercentage;
</script>

{#if isFlat}
  <FlatFields
    bind:flatFee
    bind:transactionThreshold
    bind:messageToClient
    {visitorActionNoun}
  />
{:else if isPercentage}
  <PercentageFields
    bind:feePercentage
    bind:feeMaximum
    bind:transactionThreshold
    bind:messageToClient
    {visitorActionNoun}
  />
{:else if isFlatAndPercentage}
  <FlatAndPercentageFields
    bind:flatFee
    bind:feePercentage
    bind:feeMaximum
    bind:transactionThreshold
    bind:messageToClient
    {visitorActionNoun}
  />
{/if}
