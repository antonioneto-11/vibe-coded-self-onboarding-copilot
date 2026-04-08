<script lang="ts">
  import {Checkbox} from 'Catalyst/components/Checkbox';
  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {
    accreditationCategories,
    isAcknowledgementRequired,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {withoutSubcategories as withoutSubcategoriesConfig} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/replacementConfigs';
  import {isAcknowledged} from 'Store/ibex/checkouts/sections/verificationsStore';

  let isCheckboxChecked = false;

  $: ({caCategories: categories} = accreditationCategories(
    $entity.type,
    withoutSubcategoriesConfig
  ));

  $: showAcknowledgementCheckbox = isAcknowledgementRequired(
    categories,
    $entity.caAccreditedCategory,
    $entity.caAccreditedCategory
  );

  $: isAcknowledged.set(showAcknowledgementCheckbox ? isCheckboxChecked : true);
</script>

{#if showAcknowledgementCheckbox}
  <div class="acknowledgement-required-check-box-container">
    <Checkbox
      bind:checked={isCheckboxChecked}
      data-testid="acknowledgement-checkbox"
      label="By clicking this box, I agree to the risks associated with this investment."
    />
  </div>
{/if}

<style lang="scss">
  .acknowledgement-required-check-box-container {
    margin-top: 1rem;
  }
</style>
