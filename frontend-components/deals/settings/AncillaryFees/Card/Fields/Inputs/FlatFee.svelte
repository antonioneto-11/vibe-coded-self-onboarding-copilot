<script lang="ts">
  import DollarInput from 'Components/Common/Form/DollarInput.svelte';

  export let flatFee: string;
  export let label: string = '';
</script>

<div class="form-group">
  <DollarInput bind:maskedValue={flatFee} name="flat_fee_dollars" {label} />
</div>
