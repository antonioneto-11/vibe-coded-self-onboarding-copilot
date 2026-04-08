<script lang="ts">
  import type {AncillaryFee} from 'Utility/deals/settings/AncillaryFees';
  import dayjs from 'dayjs';

  export let fee: AncillaryFee;

  const formatCentsCurrency = (input: number) => {
    return `$${(defaultNull(input) / 100).toLocaleString()}`;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const defaultNull = (value: any) => {
    return value === null ? 0 : value;
  };

  const formatDate = (input: Date) => {
    if (dayjs) {
      return dayjs(input, 'YYYY-MM-DDTHH:mm:ss.SSSZ').format(
        'MMM D, YYYY, h:mm A'
      );
    }

    return input;
  };
</script>

<tr data-testId="feeHistoryRow">
  <td>{defaultNull(fee.feePercentage)}%</td>
  <td>{formatCentsCurrency(fee.flatFeeCents)}</td>
  <td>{formatCentsCurrency(fee.transactionThresholdCents)}</td>
  <td>{formatCentsCurrency(fee.feeMaximumCents)}</td>
  <td>{fee.messageToClient}</td>
  <td class="nowrap">{formatDate(fee.createdAt)}</td>
</tr>

<style>
  .nowrap {
    white-space: nowrap;
  }
</style>
