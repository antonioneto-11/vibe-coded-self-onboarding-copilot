<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import {disbursementRequestProjectionStore} from 'Store/deals/progress/disbursementRequestsStore';

  $: lastDisbursementDate =
    $disbursementRequestProjectionStore?.lastDisbursementRequestDate || '';

  const tooltipLabel =
    'Your disbursement will be completed in 3-5 days. Status updates will be sent to your email.';
</script>

{#if lastDisbursementDate}
  <div class="flex items-center gap-8">
    <span
      class="text-gray-600 text-xs font-normal leading-5 flex items-center gap-2"
    >
      Last Disbursement: {lastDisbursementDate}
      <Icon
        name="info"
        size="16dp"
        class="cursor-pointer"
        data-testid="info-icon"
      />
      <Tooltip placement="top">
        <slot>
          <span class="flex text-center font-medium leading-[1.125rem]"
            >{tooltipLabel}</span
          >
        </slot>
      </Tooltip>
    </span>
  </div>
{/if}
