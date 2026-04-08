<script lang="ts">
  import {payoutAccount as payoutAccountStore} from 'Store/servePaymentsStore';

  import NumberField from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails/NumberField.svelte';
</script>

<div class="row">
  <div class="col-md-6">
    <NumberField
      name="routingNumber"
      label="Routing Number"
      maxlength={9}
      bind:value={$payoutAccountStore.data.routingNumber}
      error={$payoutAccountStore.errors.routingNumber}
      required
    />
  </div>
</div>
