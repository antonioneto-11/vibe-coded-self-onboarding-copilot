<script lang="ts">
  import {onMount} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import IncentiveTierCards from 'Components/InvestorFlow/v2/Components/ProductPageDetails/IncentiveTierCards.svelte';
  import {incentivePlans} from 'Store/deals/incentivePlan';
  import {dealId, deal, jwtToken} from 'Store/InvestorFlowStore';
  import {dollarsToString} from 'Utility/formatters/currency';
  import {
    TierType,
    type IncentiveTier,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import {
    groupedIncentiveTiers,
    groupIncentiveTiers,
  } from 'Store/incentiveTierStore';
  import {
    amountSelection,
    formInvestmentAmount,
    formNumberOfSecurities,
  } from 'Store/investorFlow/amountSelectionV2';

  export let exchangePrice: boolean;

  $: volumeTiers =
    $groupedIncentiveTiers.find(
      ([tierType]) => tierType === TierType.VOLUME
    )?.[1] || [];

  $: incentiveTierPresent = volumeTiers.length > 0;
  let selectedIndex = 0;
  let satisfiedIndex = 1;

  let lastAmount = 0; // Track the last amount to detect changes

  // Find the highest tier that the current amount qualifies for
  const findQualifyingTierIndex = (
    amount: number,
    tiers: IncentiveTier[]
  ): number => {
    for (let i = tiers.length - 1; i >= 0; i--) {
      if (amount >= tiers[i].minimumAmount) {
        return i;
      }
    }
    return -1; // No tier qualifies
  };

  // Calculate the correct selectedIndex based on current investment amount
  // Only update when the amount actually changes, not on every render
  $: {
    if (volumeTiers.length > 0) {
      const currentAmount = $amountSelection.baseInvestmentAmount.amount;

      // Only update selectedIndex if the amount has actually changed
      if (currentAmount !== lastAmount) {
        lastAmount = currentAmount;
        const qualifyingTierIndex = findQualifyingTierIndex(
          currentAmount,
          volumeTiers
        );
        satisfiedIndex = qualifyingTierIndex;

        // If no tier qualifies, select the first (lowest) tier
        // Otherwise, select the qualifying tier (index + 1 for carousel)
        // Ensure we don't go out of bounds
        selectedIndex =
          qualifyingTierIndex >= 0
            ? Math.min(qualifyingTierIndex + 1, volumeTiers.length - 1)
            : 0;
      }
    }
  }

  $: getButtonLabel = (incentiveTier: IncentiveTier): string => {
    const currentAmount = Number($formInvestmentAmount);
    const minimumAmount = incentiveTier.minimumAmount;
    const formatAmount = (amount: number) =>
      dollarsToString(amount, {removeZeroCents: true});
    if (incentiveTier.id === $amountSelection.unlockedVolumeTierId) {
      return 'Bonus Unlocked 🎉';
    }

    if (currentAmount > minimumAmount) {
      return `Downgrade to $${formatAmount(minimumAmount)}`;
    }

    const difference = minimumAmount - currentAmount;
    return `Add $${formatAmount(difference)} to unlock`;
  };

  const handleClick = async (investmentAmount: number) => {
    await amountSelection.load($dealId, $jwtToken, {
      investment_amount: investmentAmount,
    });

    if (exchangePrice) {
      formInvestmentAmount.set(
        String($amountSelection.baseInvestmentAmount.amount)
      );
    } else {
      formNumberOfSecurities.set(String($amountSelection.baseShares));
    }
  };

  onMount(async () => {
    try {
      await Promise.all([
        incentivePlans.load($dealId),
        groupIncentiveTiers($dealId, $deal.feature_flags, true),
      ]);
    } catch (error) {
      console.error('Error loading incentive plan or tiers', error);
    }
  });

  const handleCardClick = (event: CustomEvent<number>) => {
    const index = event.detail;
    if (volumeTiers.length > 0 && index >= 0 && index < volumeTiers.length) {
      handleClick(volumeTiers[index].minimumAmount);
    }
  };
</script>

{#if incentiveTierPresent}
  <div class="mt-8 w-full" data-testid="volume-tier-container">
    <IncentiveTierCards
      groupedIncentiveTiers={[[TierType.VOLUME, volumeTiers]]}
      addPaddingBottom={false}
      let:incentiveTier
      bind:selectedIndex
      bind:satisfiedIndex
      on:click={handleCardClick}
    >
      <Button
        label={getButtonLabel(incentiveTier)}
        class="mb-3"
        type="button"
        size="56dp"
        style="tonal"
        labelClass={{
          class: 'whitespace-nowrap',
        }}
        data-testid="volume-tier-button"
        on:click={() => handleClick(incentiveTier.minimumAmount)}
      />
    </IncentiveTierCards>
  </div>
{/if}
