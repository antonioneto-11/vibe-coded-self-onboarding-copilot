<script lang="ts">
  import {deal} from 'Store/InvestorFlowStore';
  import {amountSelection} from 'Store/investorFlow/amountSelectionV2';

  import {integerMask} from 'Utility/formatters/mask';

  $: pluralSecurityType = $deal.security_type || 'Shares';

  $: baseSecuritiesNumber = integerMask($amountSelection.baseShares);
  $: finalSharesNumber = integerMask($amountSelection.finalShares);
  $: volumeBonusSharesNumber = integerMask($amountSelection.volumeBonusShares);
  $: totalSecuritiesNumber = integerMask($amountSelection.totalShares);
</script>

<div class="flex flex-col gap-1" data-testid="total-shares">
  <div class="flex justify-between">
    <p
      class="text-[--palettes-neutral-700] font-medium"
      data-testid="total-shares-title"
    >
      Total {pluralSecurityType.toLowerCase()}
    </p>
    <div class="flex gap-2">
      <p
        class="text-[--palettes-neutral-400] font-normal line-through"
        data-testid="total-shares-base-number"
      >
        {baseSecuritiesNumber}
      </p>
      <p
        class="text-[--palettes-brand-color-400] font-medium"
        data-testid="total-shares-total-number"
      >
        {totalSecuritiesNumber}
      </p>
    </div>
  </div>
  {#if $amountSelection.volumeBonusShares}
    <div
      class="flex justify-between text-[--palettes-neutral-500] font-normal"
      data-testid="total-shares-issued-now-shares"
    >
      <p>Issued now</p>
      <p data-testid="total-shares-issued-now-shares-number">
        {finalSharesNumber}
      </p>
    </div>
    <div
      class="flex justify-between text-[--palettes-neutral-500] font-normal"
      data-testid="total-shares-issued-at-closing-shares"
    >
      <p>Issued at closing</p>
      <p data-testid="total-shares-issued-at-closing-shares-number">
        {volumeBonusSharesNumber}
      </p>
    </div>
  {/if}
</div>
