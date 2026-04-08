<!-- United States accredited options component -->
<script lang="ts">
  import {onMount} from 'svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    usSubcategorySelected,
    usAccreditedCategory,
    AccreditedName,
    type Categories,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import AccreditedOptions from '../AccreditedOptions.svelte';

  export let categories: Categories;

  onMount(() => {
    // It guarantees when an existing profile is loaded, we'll have the correct subcategory selected
    if ($entity.usAccreditedCategory) {
      // US 'categories.additional' have subcategories
      categories.additional.some(category => {
        if (category.subcategories) {
          const existingSubcategory = category.subcategories.find(
            subcategory => subcategory.value === $entity.usAccreditedCategory
          );
          if (existingSubcategory) {
            usSubcategorySelected.set(existingSubcategory.value);
            $usAccreditedCategory = category.value;
            return true;
          }
        }
        return false;
      });
      if (!$usAccreditedCategory)
        $usAccreditedCategory = $entity.usAccreditedCategory;
    }

    return () => {
      $usAccreditedCategory = '';
    };
  });
</script>

{#if categories.all.length > 0}
  <AccreditedOptions
    accreditedCategoryStore={usAccreditedCategory}
    {categories}
    accreditedName={AccreditedName.US_ACCREDITED_CATEGORY}
    isCanadian={false}
  />
{/if}
