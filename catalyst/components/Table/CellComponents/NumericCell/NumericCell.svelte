<script context="module" lang="ts">
  /**
   * Threshold for treating values as effectively zero.
   * Values with absolute value below this are normalized to 0 to prevent
   * display artifacts like "-0.00%" or "-0.00".
   * Set to 0.00005 (0.005%) because this is the smallest value that would
   * round to non-zero when displayed with 2 decimal places (e.g., 0.01%).
   */
  export const NEAR_ZERO_THRESHOLD = 0.00005;

  const percentFormatter = new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const numericFormatter = new Intl.NumberFormat('en-US', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const normalizeNearZero = (val: number): number =>
    Math.abs(val) < NEAR_ZERO_THRESHOLD ? 0 : val;
</script>

<script lang="ts">
  export let value: number | null | undefined;
  export let type: 'numeric' | 'percentage' = 'numeric';
  export let align: 'left' | 'right' | undefined = undefined;

  $: normalizedValue =
    value === null || value === undefined ? null : normalizeNearZero(value);
  $: formattedValue =
    normalizedValue === null
      ? ''
      : (type === 'percentage' ? percentFormatter : numericFormatter).format(
          normalizedValue
        );
</script>

<div
  class="text-gray-900"
  class:text-left={align === 'left'}
  class:text-right={align === 'right'}
>
  {formattedValue}
</div>
