<script lang="ts">
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import DollarInput from 'Components/Common/FormManager/DollarInput.svelte';
  import {dollarMask} from 'Utility/formatters/mask';
  import {deal} from 'Store/deals/dealStore';

  export let incentiveTier: IncentiveTier;

  let viewValue: string = incentiveTier.minimumAmount
    ? dollarMask(incentiveTier.minimumAmount).replace(/\.\d+$/, '')
    : '';

  const handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    const unmaskedValue = target.value.replace(/[$,]/g, '');
    incentiveTier.minimumAmount =
      unmaskedValue.trim() === '' ? null : parseFloat(unmaskedValue);
  };

  const mask = {
    mask: '$num',
    blocks: {
      num: {
        mask: Number,
        thousandsSeparator: ',',
        scale: 0,
        radix: '.',
        mapToRadix: [','],
        padFractionalZeros: true,
        normalizeZeros: true,
      },
    },
    lazy: false,
    overwrite: true,
  };
</script>

<label
  for="minimumAmount"
  class="mb-[0.38rem] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#344054]"
>
  Minimum Amount</label
>

<div class="mb-[1rem]" data-testid="minimum-amount-input">
  <DollarInput
    name="minimumAmount"
    bind:value={viewValue}
    iMaskOptions={mask}
    currency={$deal?.currency}
    unmask={false}
    on:input={handleInput}
  />
</div>
