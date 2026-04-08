<script lang="ts">
  import DollarInput from 'Components/Common/Form/DollarInput.svelte';

  export let feeMaximum: string;
</script>

<div class="form-group">
  <DollarInput
    bind:maskedValue={feeMaximum}
    name="fee_maximum_dollars"
    label="Maximum fee (optional)"
  />
</div>
