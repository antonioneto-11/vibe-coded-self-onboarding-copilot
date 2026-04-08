<script lang="ts">
  import {dollarMask} from 'Utility/formatters/mask';
  import {Icon} from 'Catalyst/components/Icon';
  export let currentInvestmentAmount: number;
  export let additionalInvestmentAmount: number;
  export let currencySymbol: string;
  export let volumeTierName: string;

  $: bonusMessage = volumeTierName
    ? `This investor qualifies for the ${volumeTierName} incentive tier.`
    : '';
</script>

<div
  class="flex flex-col gap-4 bg-[--palettes-info-50] border-[1px] border-[--palettes-info-175] rounded-2xl p-[--spacing-4]"
>
  <div
    class="flex flex-col gap-2 border-[1px] rounded-xl border-solid border-[--palettes-info-175] p-[--spacing-3]"
  >
    <div class="flex justify-between w-full">
      <div class="text-[--palettes-neutral-700] text-[0.875rem] font-normal">
        Current investment
      </div>
      <div class="text-[--palettes-neutral-700] text-[0.875rem] font-bold">
        {dollarMask(currentInvestmentAmount, currencySymbol)}
      </div>
    </div>
    {#if additionalInvestmentAmount > 0}
      <div class="flex justify-between w-full">
        <div class="text-[--palettes-neutral-700] text-[0.875rem] font-normal">
          Additional investment
        </div>
        <div class="text-[--palettes-neutral-700] text-[0.875rem] font-bold">
          {dollarMask(additionalInvestmentAmount, currencySymbol)}
        </div>
      </div>
    {/if}
  </div>
  {#if bonusMessage}
    <div class="flex gap-2">
      <span class="pt-[0.125rem]"
        ><Icon
          class="text-[--palettes-info-600] self-start"
          name="check_circle"
          size="20dp"
          density="compact"
          filled={true}
        />
      </span>

      <span
        class="
              inline-block
              text-[0.875rem]
              font-normal
              text-left
              text-[#667085]
            "
      >
        {bonusMessage}
      </span>
    </div>
  {/if}
</div>
