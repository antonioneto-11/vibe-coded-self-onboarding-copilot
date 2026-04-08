<!-- Canadian accredited options component -->
<script lang="ts">
  import {onMount} from 'svelte';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    caSubcategorySelected,
    caAccreditedCategory,
    AccreditedName,
    type Categories,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import AccreditedOptions from '../AccreditedOptions.svelte';
  import {defaultCaAccreditedCategory} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/caCategories';

  export let categories: Categories;

  onMount(() => {
    // It guarantees when an existing profile is loaded, we'll have the correct subcategory selected
    if ($entity.caAccreditedCategory) {
      // CA 'categories.main' have subcategories
      categories.main.some(category => {
        if (category.subcategories) {
          const existingSubcategory = category.subcategories.find(
            subcategory => subcategory.value === $entity.caAccreditedCategory
          );
          if (existingSubcategory) {
            caSubcategorySelected.set(existingSubcategory.value);
            $caAccreditedCategory = category.value;
            return true;
          }
        }
        return false;
      });

      if (!$caAccreditedCategory)
        $caAccreditedCategory = $entity.caAccreditedCategory;
    } else {
      // We define the default category for the user, based on the entity type - individual, joint, corporation or trust.
      $caAccreditedCategory = defaultCaAccreditedCategory($entity.type);
    }

    return () => {
      $caAccreditedCategory = '';
    };
  });
</script>

{#if categories.all.length > 0}
  <AccreditedOptions
    accreditedCategoryStore={caAccreditedCategory}
    {categories}
    accreditedName={AccreditedName.CA_ACCREDITED_CATEGORY}
    isCanadian={true}
  />
{/if}
