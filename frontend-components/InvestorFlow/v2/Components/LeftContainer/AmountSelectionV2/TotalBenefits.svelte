<script lang="ts">
  import {amountSelection} from 'Store/investorFlow/amountSelectionV2';

  import TotalShares from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/TotalBenefits/TotalShares.svelte';
  import ListItem from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2/TotalBenefits/ListItem.svelte';
  import CollapsibleSection from 'Catalyst/components/CollapsibleSection/CollapsibleSection.svelte';
  import CollapsibleSectionItem from 'Catalyst/components/CollapsibleSection/CollapsibleSectionItem.svelte';

  const pluralizedPerks = (numberOfPerks: number) => {
    return numberOfPerks === 1
      ? `${numberOfPerks} perk`
      : `${numberOfPerks} perks`;
  };

  $: anyBonusShares =
    $amountSelection.baseShares &&
    $amountSelection.baseShares !== $amountSelection.totalShares;
  $: anyTiers = $amountSelection.tiers.length > 0;
  $: anyMerchandise = $amountSelection.merchandise.length > 0;

  let isOpen = false;
</script>

{#if anyBonusShares || anyTiers || anyMerchandise}
  <div class="mt-3" data-testid="total-benefits-section">
    <CollapsibleSection bind:isOpen>
      <p slot="title" data-testid="total-benefits-title">Your total benefits</p>

      <div class="flex flex-col gap-3">
        {#if anyBonusShares}
          <TotalShares />
        {/if}

        {#if anyTiers || anyMerchandise}
          <div class="flex flex-col gap-1" data-testid="total-benefits-perks">
            <div class="flex justify-between">
              <p class="text-[--palettes-neutral-700] font-medium">Benefits</p>
              {#if !isOpen}
                <CollapsibleSectionItem>
                  <p
                    class="text-[--palettes-brand-color-400] font-medium"
                    data-testid="total-benefits-perks-number"
                  >
                    {pluralizedPerks(
                      $amountSelection.tiers.length +
                        $amountSelection.merchandise.length
                    )}
                  </p>
                </CollapsibleSectionItem>
              {/if}
            </div>
            {#if isOpen}
              <CollapsibleSectionItem>
                {#if anyTiers}
                  <div
                    class="flex flex-col gap-1"
                    data-testid="total-benefits-tiers"
                  >
                    <ListItem title="Bonus" />
                    <div
                      class="flex flex-col gap-1 ml-2 mb-1 pl-[calc(1rem-1px)] border-l border-solid border-[--palettes-brand-color-200] box-border"
                    >
                      {#each $amountSelection.tiers as tier}
                        <p
                          class="flex items-center gap-1 text-xs text-[--palettes-neutral-500] font-normal"
                          data-testid="total-benefits-tier-{tier}"
                        >
                          {tier}
                        </p>
                      {/each}
                    </div>
                  </div>
                {/if}
                {#if anyMerchandise}
                  <div
                    class="flex flex-col gap-1"
                    data-testid="total-benefits-merchandise"
                  >
                    {#each $amountSelection.merchandise as merchandise}
                      <ListItem title={merchandise} />
                    {/each}
                  </div>
                {/if}
              </CollapsibleSectionItem>
            {/if}
          </div>
        {/if}
      </div>
    </CollapsibleSection>
  </div>
{/if}
