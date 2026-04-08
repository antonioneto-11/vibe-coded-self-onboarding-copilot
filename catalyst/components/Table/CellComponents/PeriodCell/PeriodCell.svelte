<script lang="ts">
  import {DateTime} from 'luxon';

  export let period: string | null | undefined;
  export let periodEnd: string | null | undefined;
  export let aggregation: 'last_7_days' | 'daily' | 'weekly' | 'monthly';
  export let align: 'left' | 'right' | undefined = undefined;

  $: formattedValue = formatPeriod(period, periodEnd, aggregation);

  const formatPeriod = (
    period: string | null | undefined,
    periodEnd: string | null | undefined,
    aggregation: 'last_7_days' | 'daily' | 'weekly' | 'monthly'
  ): string => {
    if (!period) {
      return '';
    }

    const periodDate = DateTime.fromISO(period);
    if (!periodDate.isValid) {
      return period;
    }

    // Last 7 Days / Daily: Display full date (e.g., "Jul 21, 2025")
    if (aggregation === 'last_7_days' || aggregation === 'daily') {
      return periodDate.toFormat('LLL dd, yyyy');
    }

    // Weekly: Display date range (e.g., "Jul 21 - Jul 28")
    if (aggregation === 'weekly') {
      if (!periodEnd) {
        return periodDate.toFormat('LLL dd, yyyy');
      }
      const periodEndDate = DateTime.fromISO(periodEnd);
      if (!periodEndDate.isValid) {
        return periodDate.toFormat('LLL dd, yyyy');
      }

      // If same month, show "Jul 21 - 28"
      if (
        periodDate.month === periodEndDate.month &&
        periodDate.year === periodEndDate.year
      ) {
        return `${periodDate.toFormat('LLL dd')} - ${periodEndDate.toFormat(
          'dd'
        )}`;
      }
      // If different months, show "Jul 21 - Aug 04"
      return `${periodDate.toFormat('LLL dd')} - ${periodEndDate.toFormat(
        'LLL dd'
      )}`;
    }

    // Monthly: Display month and year (e.g., "July 2025")
    if (aggregation === 'monthly') {
      return periodDate.toFormat('LLLL yyyy');
    }

    return period;
  };
</script>

<div
  class="text-gray-900"
  class:text-left={align === 'left'}
  class:text-right={align === 'right'}
>
  {formattedValue}
</div>
