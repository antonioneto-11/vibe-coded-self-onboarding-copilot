<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {
    type IncentiveTier,
    LoyaltyType,
    TierType,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import IncentiveList from 'Components/IncentiveTiers/IncentiveList.svelte';
  import {
    tierSubtitleIcon,
    getTierTitle,
    getTierSubtitle,
    getTierListMessage,
    formatDateTime,
  } from 'Utility/freeSharesCard/tierUtils';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import {Badge} from 'Catalyst/components/Badge';
  import {getIcon} from 'Catalyst/utility/getIcon';

  export let incentiveTier: IncentiveTier;

  const formatActiveAt = (activeAtString: string): string => {
    const activeAt = new Date(activeAtString);
    const date = activeAt.getDate();
    const month = new Intl.DateTimeFormat('en-US', {
      month: 'short',
    }).format(activeAt);
    const year = activeAt.getFullYear();
    const time = new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: 'numeric',
    }).format(activeAt);

    return `${date} ${month} ${year} | ${time}`;
  };

  const isTimeTier = incentiveTier.tierType === TierType.TIME;
  const isLoyaltyTier = incentiveTier.tierType === TierType.LOYALTY;
  const isCodesTier = incentiveTier.tierType === TierType.FREE_SHARES_CODES;

  const shareWithLabels = {
    [TierType.FREE_SHARES_CODES]: {
      [LoyaltyType.EXISTING]: 'Existing investors',
    },
    [TierType.LOYALTY]: {
      [LoyaltyType.EXISTING]: 'Existing investors',
      [LoyaltyType.REPEAT]: 'Repeat investors',
      [LoyaltyType.RESERVATION]: 'Investors that have reserved shares',
    },
  };

  const getShareWithLabel = (tierType: TierType, loyaltyType?: LoyaltyType) =>
    shareWithLabels?.[tierType]?.[loyaltyType] ?? null;
</script>

<div class="space-y-4" data-testid="incentive-tier-preview-{incentiveTier.id}">
  {#if !isLoyaltyTier}
    <div class="border p-3 rounded-2xl bg-[#f9fafb] !mt-[0.25rem]">
      <div class="flex justify-between text-center">
        <div class="flex text-center content-center">
          <h2 class="font-inter self-center text-left decoration-skip-ink-none">
            <span
              class="text-[1.125rem] font-medium leading-[1.75rem] text-[#344054]"
              >{getTierTitle(incentiveTier, true)}</span
            >
            <span class="text-[18px] font-normal leading-[28px] text-[#667085]"
              >{getTierSubtitle(incentiveTier, 'd MMM', true)}</span
            >
          </h2>
        </div>
        <Icon
          name={getIcon(tierSubtitleIcon[incentiveTier.tierType])}
          size="24dp"
          class="text-[#667085]"
        />
      </div>
    </div>
  {/if}

  <IncentiveList
    listIcon="check_circle"
    title={getTierListMessage(incentiveTier, 'd MMM yyyy, h:mma', true)}
    fundedBy={formatDateTime(incentiveTier.fundedBy, 'd MMM yyyy, h:mma')}
    incentiveTiers={incentiveTier}
  />
  {#if !isTimeTier}
    <MenuDivider />
    <div
      class="flex justify-between items-center gap-3 text-gray-600 text-sm"
      data-testid="tier-preview-footer"
    >
      {#if isCodesTier}
        <Badge label="xxxxxx-{incentiveTier.codePostfix}" />
      {/if}
      {#if getShareWithLabel(incentiveTier.tierType, incentiveTier.loyaltyType)}
        <div class="flex items-center gap-2" data-testid="share-with">
          Share with <Badge
            label={getShareWithLabel(
              incentiveTier.tierType,
              incentiveTier.loyaltyType
            )}
          />
        </div>
      {/if}
      {#if isCodesTier}
        <div class="flex gap-2 items-center" data-testid="active-at">
          <Icon class="text-[#58ADA6]" name="schedule_send" size="24dp" />
          {formatActiveAt(incentiveTier.activeAt)}
        </div>
      {/if}
    </div>
  {/if}
</div>
