<script lang="ts">
  import PercentageInput from './PercentageInput.svelte';
  import {formatPercentage} from 'Utility/formatters/percentage';

  export let label: string;
  export let value: number;
  export let id: string;
  export let testId: string = '';
  export let name: string;
  export let min = 1;
  export let displayValue: string = null;

  const DECIMAL_TO_PERCENT_DIGITS_OFFSET = 2;
  const bonusFractionDigits = 1;

  const discountToBonus = (discountDecimal: number): number => {
    const safe = discountDecimal ?? 0;
    const bonus = safe >= 1 ? 0 : safe / (1 - safe);

    return parseFloat(
      bonus.toFixed(DECIMAL_TO_PERCENT_DIGITS_OFFSET + bonusFractionDigits)
    );
  };

  const bonusToDiscount = (bonusDecimal: number): number => {
    const safe = bonusDecimal ?? 0;
    return safe / (1 + safe);
  };

  let bonusValue: number = discountToBonus(value);

  $: value = bonusToDiscount(bonusValue);

  $: equivalentDiscountText = `Equivalent to ${formatPercentage(
    value
  )}% discount on share price`;
</script>

<PercentageInput
  {label}
  bind:value={bonusValue}
  {id}
  {testId}
  {name}
  {min}
  max={undefined}
  fractionDigits={bonusFractionDigits}
  bind:displayValue
/>
<div class="text-[#667085] text-[0.75rem]">
  {equivalentDiscountText}
</div>
