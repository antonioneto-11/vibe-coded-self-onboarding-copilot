<script lang="ts">
  import {onMount} from 'svelte';

  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {
    usAccreditedCategory,
    AccreditedName,
    type Categories,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';

  import Description from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Common/Description.svelte';
  import Selector from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Common/Selector.svelte';

  export let categories: Categories;

  $: options = categories.all.map(category => ({
    label: category.title,
    value: category.value,
    description: category.description,
  }));

  let isAccreditedCategoryLoaded = false;

  onMount(() => {
    if (!$usAccreditedCategory) {
      if ($entity.usAccreditedCategory) {
        $usAccreditedCategory = $entity.usAccreditedCategory;
      } else {
        $usAccreditedCategory = options[0]?.value;
      }
    }

    isAccreditedCategoryLoaded = true;

    return () => {
      $usAccreditedCategory = '';
    };
  });

  const onSelect = (event: CustomEvent) => {
    $usAccreditedCategory = event.detail.value;
  };
</script>

<Description
  name="reg-a-form-accredited"
  description="I qualify as an accredited investor"
  drawerHeader="Accredited investor"
>
  <p slot="tooltip-content" data-testid="reg-a-form-accredited-tooltip-content">
    Accredited investor: Accredited investors are considered financially
    sophisticated and able to sustain the risk of loss. Most individuals who
    qualify as accredited investors do so based on wealth and income thresholds. <button
      type="button"
      class="text-[--toggle-slots-label-color] z-[99]"
      on:mousedown={() => {
        // This is a workaround to prevent the popover from closing.
        // There is a bug in the popover component in flowbite-svelte
        // that causes it to close when a button is clicked.
        window.open(
          'https://www.sec.gov/education/capitalraising/building-blocks/accredited-investor',
          '_blank'
        );
      }}
    >
      Learn more
    </button>
  </p>
</Description>

{#if isAccreditedCategoryLoaded}
  <Selector
    name={AccreditedName.US_ACCREDITED_CATEGORY}
    {options}
    value={options.find(option => option.value === $usAccreditedCategory)}
    {onSelect}
  />
{/if}
