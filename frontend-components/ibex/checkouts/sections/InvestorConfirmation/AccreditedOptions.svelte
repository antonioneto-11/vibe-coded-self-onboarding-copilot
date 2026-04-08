<script lang="ts">
  import {
    usSubcategorySelected,
    caSubcategorySelected,
    isAcknowledgementRequired,
    showAcknowledgementCheckbox,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import type {
    AccreditationCategory,
    Categories,
    AccreditedName,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import RadioInput from 'Components/Common/Form/RadioInput.svelte';
  import AngleDown from 'Components/Common/icons/AngleDown.svelte';
  import SlideLocalWrapper from 'Components/Common/Transitions/SlideLocalWrapper.svelte';
  import type {Writable} from 'svelte/store';
  import CaAccreditationAcknowledgement from 'Components/ibex/checkouts/sections/InvestorConfirmation/AccreditedOptions/CaAccreditationAcknowledgement.svelte';

  export let accreditedCategoryStore: Writable<string>;
  export let accreditedName: AccreditedName;
  export let categories: Categories;
  export let isCanadian: boolean;

  let showAdditionalOptions: boolean = false;

  const toggleAdditionalOptions = (): void => {
    showAdditionalOptions = !showAdditionalOptions;
  };
  const subcategoriesVisible = (subcategories: AccreditationCategory[]) => {
    if (showAdditionalOptions) return subcategories;
    const subcategory = subcategories.find(
      subcategory => subcategory.value === $accreditedCategoryStore
    );
    if (subcategory) return [subcategory];
    return [];
  };
  $: additionalSelected = categories?.additional?.find(
    category => category.value === $accreditedCategoryStore
  );

  $: additionalCategory = additionalSelected ? [additionalSelected] : [];

  // Subcategory utilities
  $: subcategoryName = isCanadian
    ? 'caAccreditedSubcategory'
    : 'usAccreditedSubcategory';
  $: subcategorySelected = isCanadian
    ? caSubcategorySelected
    : usSubcategorySelected;

  // Visible categories
  $: visibleCategories = showAdditionalOptions
    ? categories?.additional
    : additionalCategory;

  // Show additional options button
  $: showAdditionalOptionsButton = categories?.additional?.length > 0;

  // Disable additional options button
  $: disableAdditionalOptionsButton =
    categories?.additional?.length === 1 &&
    $accreditedCategoryStore === visibleCategories[0]?.value;

  // Show Acknowledgement Checkbox if the selected category requires it
  $: {
    if (isCanadian) {
      $showAcknowledgementCheckbox = isAcknowledgementRequired(
        categories,
        $accreditedCategoryStore,
        $subcategorySelected
      );
    }
  }
</script>

<!-- local transition cleans up "snapping" when parent is opened/closed -->
<SlideLocalWrapper>
  <div class="categories-container" data-testid="main-categories-container">
    <div class="accreditation-text">Select the appropriate category:</div>
    {#each categories.main as category}
      <div
        class="exemptions-item my-2"
        class:selected-item={category.value === $accreditedCategoryStore}
      >
        <RadioInput
          name={accreditedName}
          label={category.title}
          value={category.value}
          description={category.description}
          bind:group={$accreditedCategoryStore}
          required
          isClickableBox
        />
        {#if category.subcategories && category.value === $accreditedCategoryStore}
          <SlideLocalWrapper>
            {#each category.subcategories as subcategories (subcategories.value)}
              <SlideLocalWrapper>
                <div class="exemptions-item-container">
                  <div
                    class="exemptions-item"
                    class:selected-item={subcategories.value ===
                      $subcategorySelected}
                  >
                    <RadioInput
                      name={subcategoryName}
                      label={subcategories.title}
                      value={subcategories.value}
                      description={subcategories.description}
                      bind:group={$subcategorySelected}
                      required
                      isClickableBox
                    />
                  </div>
                </div>
              </SlideLocalWrapper>
            {/each}
          </SlideLocalWrapper>
        {/if}
      </div>
    {/each}
    {#if showAdditionalOptionsButton}
      <div class="button-container">
        <button
          type="button"
          class="btn btn-outline show-more-button flex align-items-center gap-0.5"
          on:click={toggleAdditionalOptions}
          aria-expanded={showAdditionalOptions}
          data-testid="show-additionals-button"
          disabled={disableAdditionalOptionsButton}
        >
          {showAdditionalOptions ? 'Hide' : 'Show'}
          additional options
          <AngleDown />
        </button>
      </div>
    {/if}
    {#each visibleCategories as category (category.value)}
      <SlideLocalWrapper>
        <div class="exemptions-item-container">
          <div
            class="exemptions-item"
            class:selected-item={category.value === $accreditedCategoryStore}
          >
            <RadioInput
              name={accreditedName}
              label={category.title}
              value={category.value}
              description={category.description}
              bind:group={$accreditedCategoryStore}
              on:change={() => subcategorySelected.set('')}
              required
              isClickableBox
            />
            {#if category.subcategories && category.value === $accreditedCategoryStore}
              <SlideLocalWrapper>
                {#each subcategoriesVisible(category.subcategories) as subcategories (subcategories.value)}
                  <SlideLocalWrapper>
                    <div class="exemptions-item-container">
                      <div
                        class="exemptions-item"
                        class:selected-item={subcategories.value ===
                          $subcategorySelected}
                      >
                        <RadioInput
                          name="usAccreditedSubcategory"
                          label={subcategories.title}
                          value={subcategories.value}
                          description={subcategories.description}
                          bind:group={$subcategorySelected}
                          required
                          isClickableBox
                        />
                      </div>
                    </div>
                  </SlideLocalWrapper>
                {/each}
              </SlideLocalWrapper>
            {/if}
          </div>
        </div>
      </SlideLocalWrapper>
    {/each}
  </div>
  <!-- Accreditation Acknowledgement Checkbox -->
  {#if isCanadian && $showAcknowledgementCheckbox}
    <CaAccreditationAcknowledgement />
  {/if}
</SlideLocalWrapper>

<style lang="postcss">
  .exemptions-item {
    border: 0.065rem solid var(--palettes-neutral-75, #eaecf0);
    background-color: var(
      --dm-bg-primary-color,
      var(--palettes-neutral-0, #ffffff)
    );
    border-radius: 0.25rem;
    filter: drop-shadow(0 0.065rem 0.125rem rgba(16, 24, 40, 0.05));
    padding: 1rem;

    & :global(.form-group) {
      & :global(.form-check-description) {
        color: var(
          --dm-text-secondary-color,
          var(--palettes-neutral-575, #667085)
        );
      }
    }
  }
  .exemptions-item-container {
    padding: 0.25rem 0;
  }
  .categories-container {
    & :global(> div:last-child .exemptions-item-container) {
      padding-bottom: 0.5rem;
    }
  }
  .button-container {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .show-more-button {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin: 1rem 0;
    & :global(.angle-down) {
      transition: transform 0.2s ease-in;
      margin-left: 0.815rem;
    }
    &[aria-expanded='true'] :global(.angle-down) {
      transform: rotate(0.5turn);
    }
  }
  .selected-item {
    border: 0.065rem solid var(--primary, #1570ef);
  }
  .accreditation-text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
  }
</style>
