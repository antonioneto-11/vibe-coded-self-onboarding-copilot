<script lang="ts">
  import {
    dollarsToString,
    type FormatCurrencyOptions,
  } from 'Utility/formatters/currency';
  import type {
    CampaignAnalyticsItem,
    CampaignAnalyticsResponse,
  } from 'Types/Ttw/TtwTypes';
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let analytic: CampaignAnalyticsResponse;
  export let item: CampaignAnalyticsItem;
  export let key: string;

  const options: FormatCurrencyOptions = {removeZeroCents: true};
  const moneySymbol: string = item.moneyValue ? '$' : '';
  const thirdLineColor: string = item.moneyValue ? '#667085' : '#58ADA6';
</script>

<div class="flex flex-col gap-2" data-testid={`campaign-analytics-${key}`}>
  <Tooltip tooltipText={item.tooltip} position="top">
    <div class="text-xs text-[#2E9990]">{item.title}</div>
  </Tooltip>
  <div class="text-md text-[#344054] font-medium">
    {moneySymbol}
    {dollarsToString(analytic[item.secondaryValue], options)}
  </div>
  {#if item.thirdValue}
    <div class="text-xs text-[{thirdLineColor}]">
      {moneySymbol}
      {item.moneyValue
        ? dollarsToString(analytic[item.thirdValue], options)
        : analytic[item.thirdValue]}
      {item.thirdLabel}
    </div>
  {/if}
</div>
