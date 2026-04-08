<script lang="ts">
  import StatusCard from 'Components/deals/Progress/Sections/Disbursement/StatusCard.svelte';
  import {disbursementRequestProjectionStore} from 'Store/deals/progress/disbursementRequestsStore';
</script>

<StatusCard
  title="Total amount raised"
  amount={$disbursementRequestProjectionStore?.totalRaisedAmount
    .formattedAmount}
  data-testid="total-amount-raised-card"
/>
