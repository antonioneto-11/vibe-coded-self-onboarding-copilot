<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {
    TierType,
    type IncentiveTier,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import {
    shouldShowSubtitleList,
    tierSubtitleIcon,
    tierListIcon,
    getTierTitle,
    getTierSubtitle,
    getTierListMessage,
    formatDateTime,
    getIncentiveNotice,
  } from 'Utility/freeSharesCard/tierUtils';
  import {getIcon} from 'Catalyst/utility/getIcon';
  import IncentiveList from 'Components/IncentiveTiers/IncentiveList.svelte';
  import TiersCountDown from 'Components/InvestorFlow/v2/Components/ProductPageDetails/TiersCountDown.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import {deal} from 'Store/InvestorFlowStore';

  export let incentiveTier: IncentiveTier;

  const tierType: TierType = incentiveTier.tierType;
  const title: string = incentiveTier.name;
  const mainTitle: string = getTierTitle(incentiveTier);
  const subtitleMessage: string = getTierSubtitle(incentiveTier);
  const subtitleIcon = getIcon(tierSubtitleIcon[tierType]);
  const listMessage = getTierListMessage(incentiveTier);
  const listIcon = getIcon(tierListIcon[tierType]);
  const notice = getIncentiveNotice(incentiveTier, $deal?.company?.name);

  const shouldShowSubtitle = shouldShowSubtitleList.includes(tierType);
  const shouldShowCountdown =
    [TierType.TIME, TierType.TIME_VOLUME, TierType.TIME_LOYALTY].includes(
      tierType
    ) && incentiveTier.endAt;
  const formatEndAt: string = shouldShowCountdown
    ? new Date(incentiveTier.endAt).toISOString()
    : '';

  const mappings = {
    '--section-notice-variants-semantic-neutral-base-bg-color':
      'var(--dm-bg-secondary-color,var(--palettes-neutral-50))',
    '--section-notice-variants-semantic-neutral-message-color':
      'var(--dm-text-primary-color,var(--palettes-neutral-500))',
    '--section-notice-variants-semantic-neutral-icon-color':
      'var(--dm-text-primary-color,var(--palettes-neutral-500))',
  };
</script>

<div
  class="flex flex-col pt-[1.25rem] px-[1.25rem] pb-[1.5rem]"
  data-testid="product-page-incentive-tier-card"
>
  <div class="pb-[0.75rem] flex justify-between items-center">
    <h2
      class="font-[--dm-font-family,'Inter'] text-sm font-medium leading-[1.25rem] text-left text-[--dm-primary-color,var(--palettes-brand-color-500)]"
    >
      {title}
    </h2>
    {#if shouldShowCountdown}
      <div class="flex justify-between">
        <div>
          <TiersCountDown EndAt={formatEndAt} />
        </div>
      </div>
    {/if}
  </div>
  {#if shouldShowSubtitle}
    <slot {incentiveTier}>
      <div
        class="flex p-3 rounded-md border border-[0.063rem] border-solid !border-[--palettes-neutral-75,#EAECF0] justify-between items-center bg-[--dm-bg-secondary-color,var(--palettes-neutral-25,#FCFCFD)] mb-3"
      >
        <div>
          <span
            data-testid="tier-type"
            class="font-[--dm-font-family,'Inter'] text-[1.125rem] font-medium leading-[1.75rem] text-left decoration-skip-ink-none text-[--dm-text-primary-color,var(--palettes-neutral-800,#344054)]"
            >{mainTitle}</span
          >
          <span
            class="font-[--dm-font-family,'Inter'] text-[18px] font-normal leading-[28px] text-left decoration-skip-ink-none text-[--dm-text-secondary-color,var(--palettes-neutral-575,#667085)]"
            >{subtitleMessage}</span
          >
        </div>
        <div
          class="tiers-card-icon-container bg-[--dm-bg-primary-color,var(--palettes-neutral-50,#f1f1f1)] rounded-full w-8 h-8 flex items-center justify-center"
        >
          <Icon
            class="text-[--dm-text-secondary-color,var(--palettes-neutral-500,#777777)]"
            name={subtitleIcon}
            size="24dp"
            density="compact"
          />
        </div>
      </div>
    </slot>
  {/if}
  <IncentiveList
    {listIcon}
    title={listMessage}
    fundedBy={formatDateTime(incentiveTier.fundedBy, 'd MMM yyyy, h:mma')}
    incentiveTiers={incentiveTier}
  />
  {#if notice}
    <CatalystStyleOverwrite {mappings}>
      <SectionNotice semantic="neutral" class="mt-[var(--spacing-4)]">
        {notice}
      </SectionNotice>
    </CatalystStyleOverwrite>
  {/if}
</div>
