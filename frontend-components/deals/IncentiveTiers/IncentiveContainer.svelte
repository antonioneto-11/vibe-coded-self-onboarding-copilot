<script lang="ts">
  import {onMount} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';
  import Notifications from 'Components/Common/Notifications.svelte';
  import BannerNoIncentives from 'Components/deals/IncentiveTiers/Common/BannerNoIncentives.svelte';
  import MaximumDiscount from 'Components/deals/IncentiveTiers/Common/MaximumDiscount.svelte';
  import FreeSharesBanner from 'Components/deals/IncentiveTiers/Offers/FreeSharesBanner.svelte';
  import ChooseIncentiveTier from 'Components/deals/IncentiveTiers/Offers/ChooseIncentiveTier.svelte';
  import TierGroupsForm from 'Components/deals/IncentiveTiers/Offers/TierGroupsForm.svelte';
  import CodeUsage from 'Components/deals/IncentiveTiers/CodeUsage.svelte';
  import {
    type IncentiveTier,
    TierType,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import {alertStore} from 'Store/LocalAlertStore';
  import {
    IncentivePages,
    incentivePageState,
    FloatingFormPrimaryLabelValues,
  } from 'Store/deals/incentiveTiers/pageState';
  import {
    incentiveOptionsStore,
    selectedOptionsStore,
    freeSharesEnabledStore,
  } from 'Store/deals/incentiveTiers/optionsStore';
  import {
    loadDealFeatureFlags,
    dealFeatureFlagsStore,
  } from 'Store/deals/dealFeatureFlagsStore';
  import {
    groupedIncentiveTiers,
    groupIncentiveTiers,
    updateGroupedIncentiveTiers,
    hasAnOpenTierForm,
  } from 'Store/incentiveTierStore';
  import {showMaximumDiscount} from 'Store/incentiveTiers/showMaximumDiscountStore';
  import {maximumFreeSharesStore} from 'Store/deals/incentiveTiers/maximumFreeSharesStore';

  import {defaultTier} from 'Utility/deals/incentiveTiers/defaults';
  import {upsertIncentiveTiers} from 'Utility/deals/incentive_tier/upsertIncentiveTiersService';
  import {freeSharesEnabled} from 'Utility/deals/incentive_tier/flags';
  import {patchMaximumFreeShares} from 'Utility/deals/settings/incentiveTiers/patchMaximumFreeShares';
  import {isFreeSharesTier} from 'Store/deals/incentiveTiers/tierTypesUtils';
  import {deal} from 'Store/deals/dealStore';

  export let dealId: number;
  export let dealUid: string;

  let isTiersValid = false;
  let isTiersDirty = false;
  let isFreeSharesBannerEnabled = false;
  let hasOpenChild = false;

  $: hasFreeSharesCodesTier = $groupedIncentiveTiers?.some(
    group => group[0] === TierType.FREE_SHARES_CODES
  );

  let maxDiscountPercentage = null;
  let maxDiscountDirty = false;
  let submitInProgress = false;
  const saveTierAction = FloatingFormPrimaryLabelValues.SAVE;
  const addTierAction = FloatingFormPrimaryLabelValues.ADD_INCENTIVE;

  $: dealHasNoTiers = $groupedIncentiveTiers?.length === 0;
  $: hasUserSelectedTierOption = $selectedOptionsStore.length > 0;
  $: hasUnsavedChanges =
    maxDiscountDirty ||
    ($maximumFreeSharesStore.isDirty && !dealHasNoTiers) ||
    isTiersValid;

  $: floatingActionLabel = hasOpenChild
    ? saveTierAction
    : hasUserSelectedTierOption
      ? addTierAction
      : saveTierAction;

  $: showFloatingActions =
    $hasAnOpenTierForm || hasUserSelectedTierOption || maxDiscountDirty;

  $: disableFloatingActions =
    submitInProgress ||
    (floatingActionLabel === saveTierAction && !hasUnsavedChanges);

  $: showForm = [IncentivePages.LIST, IncentivePages.FIRST_TIER].includes(
    $incentivePageState
  );

  onMount(async () => {
    await deal.load(dealId);
    await loadDealFeatureFlags(dealId);

    await groupIncentiveTiers(dealUid, $dealFeatureFlagsStore);
    $freeSharesEnabledStore = $groupedIncentiveTiers.some(
      group =>
        group[0] === TierType.FREE_SHARES ||
        group[0] === TierType.FREE_SHARES_CODES
    );
    incentiveOptionsStore.setDefault();

    isFreeSharesBannerEnabled = freeSharesEnabled($dealFeatureFlagsStore);

    maximumFreeSharesStore.set({
      maximumFreeShares: $deal.maximum_free_shares,
      allowExistingFreeShares: $deal.allow_existing_free_shares,
      isDirty: false,
    });
    maxDiscountPercentage = $deal.maximum_discount_percentage;

    if ($groupedIncentiveTiers.length === 0) {
      incentivePageState.set(IncentivePages.NO_TIER);
    } else {
      incentivePageState.set(IncentivePages.LIST);
    }
  });

  const resetToNoTier = () => {
    incentivePageState.set(IncentivePages.NO_TIER);
    incentiveOptionsStore.setDefault();
  };

  const passesFreeSharesValidation = () => {
    if (!isFreeSharesBannerEnabled) {
      return true;
    }

    const isCreatingFreeSharesTier = $selectedOptionsStore.some(option =>
      isFreeSharesTier(option.plan)
    );

    const hasExistingFreeSharesTiers =
      $groupedIncentiveTiers?.some(([tierType]) =>
        isFreeSharesTier(tierType)
      ) ?? false;

    const needsValidation =
      isCreatingFreeSharesTier || hasExistingFreeSharesTiers;

    if (needsValidation) {
      return (
        freeSharesBannerComponent &&
        freeSharesBannerComponent.validateFreeShares()
      );
    }

    return true;
  };

  const maximumDiscountReady = (): boolean => {
    if ($showMaximumDiscount && maxDiscountComponent) {
      return maxDiscountComponent.validateMaxDiscount();
    }

    return true;
  };

  const navigateToFirstTier = () => {
    incentivePageState.set(IncentivePages.FIRST_TIER);
  };

  const addNewTierToList = () => {
    const newTierType = $selectedOptionsStore[0].plan;
    if (newTierType) {
      floatingActionLabel = saveTierAction;
    }

    const existingGroupIndex = $groupedIncentiveTiers.findIndex(
      ([tierType]) => tierType === newTierType
    );

    if (existingGroupIndex !== -1) {
      groupedIncentiveTiers.update(currentGroups => {
        const updatedGroups = [...currentGroups];
        const targetGroup = updatedGroups[existingGroupIndex];
        const newTier = {...defaultTier(), tierType: newTierType};
        const updatedTiers = [...targetGroup[1], newTier];
        updatedGroups[existingGroupIndex] = [newTierType, updatedTiers];
        return updatedGroups;
      });
    } else {
      groupedIncentiveTiers.update(current => {
        return [
          ...current,
          [newTierType, [{...defaultTier(), tierType: newTierType}]],
        ];
      });
    }

    incentiveOptionsStore.setDefault();
  };

  const saveMaximumFreeShares = async () => {
    try {
      await patchMaximumFreeShares(
        dealId,
        $maximumFreeSharesStore.maximumFreeShares,
        $maximumFreeSharesStore.allowExistingFreeShares
      );
      return true;
    } catch (error) {
      console.error(error);
      return false;
    } finally {
      $maximumFreeSharesStore.isDirty = false;
    }
  };

  const saveIncentiveTiers = async () => {
    if (!isTiersValid) return false;

    try {
      const response = await upsertIncentiveTiers(dealId);

      if (response.success) {
        updateGroupedIncentiveTiers(response.results as IncentiveTier[]);
        return true;
      } else {
        const successfulTiers = response.results?.filter(
          item => !('error' in item)
        ) as IncentiveTier[];
        updateGroupedIncentiveTiers(successfulTiers);
        throw new Error(response.errors.join(', '));
      }
    } finally {
      isTiersValid = false;
    }
  };

  let freeSharesBannerComponent: FreeSharesBanner;
  let maxDiscountComponent: MaximumDiscount;

  const handlePrimaryAction = async () => {
    if (!passesFreeSharesValidation() || !maximumDiscountReady()) {
      return;
    }

    if (floatingActionLabel === saveTierAction) {
      const promisesToRun = [];

      if (isTiersValid) {
        promisesToRun.push(saveIncentiveTiers());
      }

      if (isFreeSharesBannerEnabled && $maximumFreeSharesStore.isDirty) {
        promisesToRun.push(saveMaximumFreeShares());
      }

      if ($showMaximumDiscount && maxDiscountDirty) {
        promisesToRun.push(maxDiscountComponent.saveMaximumDiscount(dealId));
      }

      if (promisesToRun.length === 0) return;

      submitInProgress = true;
      try {
        await Promise.all(promisesToRun);

        alertStore.setAlert({
          message: 'Changes saved successfully',
          type: 'success',
        });
      } catch (error) {
        alertStore.setAlert({
          message: error.message,
          type: 'danger',
        });
      } finally {
        submitInProgress = false;
      }
    } else {
      addNewTierToList();
    }
  };

  const handleAddNewTierToGroup = (groupIndex: number) => {
    if ($hasAnOpenTierForm) return;

    incentiveOptionsStore.clearSelections();

    groupedIncentiveTiers.update(currentGroups => {
      if (groupIndex < 0 || groupIndex >= currentGroups.length) {
        console.error(`Invalid group index: ${groupIndex}`);
        return currentGroups;
      }

      const updatedGroups = [...currentGroups];
      const targetGroup = updatedGroups[groupIndex];

      const tierType = targetGroup[0];

      const newTier = {...defaultTier(), tierType: tierType};

      const updatedTiers = [...targetGroup[1], newTier];

      updatedGroups[groupIndex] = [tierType, updatedTiers];

      return updatedGroups;
    });
  };

  $: if ($groupedIncentiveTiers?.length === 0) {
    hasOpenChild = false;
    $hasAnOpenTierForm = false;
  }
</script>

<CatalystApp>
  {#if showForm}
    <div class="flex flex-col justify-center items-start gap-3 self-stretch">
      {#if isFreeSharesBannerEnabled}
        <FreeSharesBanner bind:this={freeSharesBannerComponent} />
      {/if}
      {#if $showMaximumDiscount}
        <MaximumDiscount
          bind:this={maxDiscountComponent}
          bind:maxDiscountPercentage
          bind:dirty={maxDiscountDirty}
        />
      {/if}
      {#if hasFreeSharesCodesTier}
        <CodeUsage {dealId} />
      {/if}
      {#each $groupedIncentiveTiers as [tierType, incentiveTiers], index (tierType)}
        <TierGroupsForm
          {tierType}
          {dealId}
          bind:incentives={incentiveTiers}
          bind:valid={isTiersValid}
          bind:dirty={isTiersDirty}
          bind:isOpen={hasOpenChild}
          on:addTier={() => handleAddNewTierToGroup(index)}
          on:allTiersDeleted={resetToNoTier}
          on:tierCanceled={() => incentiveOptionsStore.clearSelections()}
          on:groupChanged={() => incentiveOptionsStore.setDefault()}
        />
      {/each}

      {#if !$hasAnOpenTierForm}
        <ChooseIncentiveTier opened={dealHasNoTiers} />
      {/if}
    </div>
    {#if showFloatingActions}
      <FloatingFormActions
        class="fixed bottom-6"
        primaryLabel={floatingActionLabel}
        primaryType="submit"
        formId="something-id"
        on:primary-action={handlePrimaryAction}
        disabled={disableFloatingActions}
      />
    {/if}
  {:else if $incentivePageState === IncentivePages.NO_TIER}
    <BannerNoIncentives on:click={navigateToFirstTier} />
  {/if}
  <Notifications />
</CatalystApp>
