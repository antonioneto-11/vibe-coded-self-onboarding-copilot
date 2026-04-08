<script lang="ts">
  import TierForm from 'Components/deals/IncentiveTiers/Offers/TierForm.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import type {TierType} from 'Types/incentiveTier/incentiveTierTypes';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import type {IconProps} from 'Catalyst/components/Icon';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {createEventDispatcher} from 'svelte';
  import {groupedIncentiveTiers} from 'Store/incentiveTierStore';
  import {
    tierBadgeText,
    tierSubtitleIcon,
  } from 'Utility/freeSharesCard/tierUtils';
  import {getIcon} from 'Catalyst/utility/getIcon';

  export let incentives: IncentiveTier[] = [];
  export let dealId: number;
  export let tierType: TierType;
  export let valid = false;
  export let dirty = false;
  export let isOpen = false;

  const tierValids: boolean[] = Array(incentives.length).fill(false);
  const tierIsDirty: boolean[] = Array(incentives.length).fill(false);
  const tierOpens: boolean[] = Array(incentives.length).fill(false);
  const badgeLabel: string = tierBadgeText[tierType];
  const badgeIcon: IconProps['name'] = getIcon(tierSubtitleIcon[tierType]);
  const dispatch = createEventDispatcher<{
    addTier: void;
    allTiersDeleted: void;
    groupChanged: void;
    tierCanceled: void;
  }>();

  $: valid = tierValids.every(tierValid => tierValid);
  $: dirty = tierIsDirty.every(tierDirty => tierDirty);
  $: isOpen = tierOpens.length && tierOpens.some(tierOpen => tierOpen);

  const handleAddTierClick = () => {
    dispatch('addTier');
  };

  const removeTierFromGroup = (
    group: [TierType, IncentiveTier[]],
    targetTierType: TierType,
    tierIdToRemove: number
  ): [TierType, IncentiveTier[]] => {
    const [type, tiers] = group;
    if (type !== targetTierType) {
      return group;
    }
    const updatedTiers = tiers.filter(tier => tier.id !== tierIdToRemove);
    return [type, updatedTiers];
  };

  const handleTierDeleted = event => {
    const deletedTierId = event.detail.id;

    groupedIncentiveTiers.update(currentGroupedTiers => {
      const updatedGroups = currentGroupedTiers
        .map(group => removeTierFromGroup(group, tierType, deletedTierId))
        .filter(group => group[1].length > 0);

      if (updatedGroups.length === 0) {
        dispatch('allTiersDeleted');
      }

      return updatedGroups;
    });
    dispatch('groupChanged');
  };

  const updateGlobalStoreAfterCancel = () => {
    groupedIncentiveTiers.update(currentGroupedTiers => {
      return currentGroupedTiers
        .map(group => {
          if (group[0] === tierType) {
            const updatedGroup: [TierType, IncentiveTier[]] = [
              tierType,
              incentives,
            ];
            return updatedGroup;
          }
          return group;
        })
        .filter(group => group[1].length > 0);
    });
  };

  const handleTierCanceled = event => {
    const canceledTierIndex = event.detail.index;

    incentives = incentives.filter((_, i) => i !== canceledTierIndex);

    tierValids.splice(canceledTierIndex, 1);
    tierIsDirty.splice(canceledTierIndex, 1);
    tierOpens.splice(canceledTierIndex, 1);

    if (incentives.length === 0) {
      groupedIncentiveTiers.update(currentGroupedTiers => {
        return currentGroupedTiers.filter(group => group[0] !== tierType);
      });

      const remainingGroups = $groupedIncentiveTiers.filter(
        group => group[0] !== tierType
      );

      if (remainingGroups.length === 0) {
        dispatch('allTiersDeleted');
      } else {
        dispatch('groupChanged');
      }
    } else {
      updateGlobalStoreAfterCancel();
      dispatch('groupChanged');
    }

    isOpen = false;
    dispatch('tierCanceled');
  };
</script>

<div
  class="rounded-2xl border border-gray-200 bg-[#FCFCFD] pt-[1rem] px-[1.25rem] pb-[1.25rem] w-full"
  data-testid="tier-form"
>
  <h2
    class="font-inter text-base font-medium leading-6 text-[#344054] pb-[0.5rem]"
  >
    Incentive plan
  </h2>

  <Button
    class="mt-[0.75rem] p-[0.25rem_0.5rem]"
    label={badgeLabel}
    leadingIcon={badgeIcon}
    trailingIcon="close"
    size="xs"
    style="tonal"
  />

  {#each incentives as incentive, i}
    <TierForm
      bind:incentiveTier={incentive}
      bind:valid={tierValids[i]}
      bind:dirty={tierIsDirty[i]}
      bind:isOpen={tierOpens[i]}
      index={i}
      {dealId}
      on:tierDeleted={handleTierDeleted}
      on:tierCanceled={handleTierCanceled}
    />
  {/each}

  <button
    class="border border-[#EAECF0] p-4 rounded-2xl w-full my-4 hover:cursor-pointer hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-200"
    on:click={() => handleAddTierClick()}
  >
    <div
      class="flex items-center w-full text-gray-500"
      data-testid="add-tier-button"
    >
      <Icon name="add" size="24dp" class="text-[#667085]" />
      <span> Add tier </span>
    </div>
  </button>
</div>
