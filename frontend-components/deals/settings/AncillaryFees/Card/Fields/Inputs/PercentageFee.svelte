<script lang="ts">
  import NumberInput from 'Components/deals/settings/AncillaryFees/NumberInput.svelte';

  export let feePercentage: number;
  export let label: string = '';
</script>

<NumberInput
  name="fee_percentage"
  bind:value={feePercentage}
  min={0}
  max={100}
  step={0.01}
  {label}
/>
