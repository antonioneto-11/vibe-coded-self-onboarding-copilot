<script lang="ts">
  import {payoutAccount as payoutAccountStore} from 'Store/servePaymentsStore';

  import NumberField from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/NumberField.svelte';
</script>

<div class="row">
  <div class="col-md-6">
    <NumberField
      name="institutionNumber"
      label="Institution Number"
      maxlength={3}
      bind:value={$payoutAccountStore.data.institutionNumber}
      error={$payoutAccountStore.errors.institutionNumber}
      required
    />
  </div>
  <div class="col-md-6">
    <NumberField
      name="transitNumber"
      label="Transit Number"
      maxlength={5}
      bind:value={$payoutAccountStore.data.transitNumber}
      error={$payoutAccountStore.errors.transitNumber}
      required
    />
  </div>
</div>
