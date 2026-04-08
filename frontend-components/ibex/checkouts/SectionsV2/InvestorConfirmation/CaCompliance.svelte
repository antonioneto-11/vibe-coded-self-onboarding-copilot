<script lang="ts">
  import {onMount} from 'svelte';

  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {
    caAccreditedCategory,
    AccreditedName,
    isAcknowledgementRequired,
    type Categories,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {dollarMask} from 'Utility/formatters/mask';

  import Description from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Common/Description.svelte';
  import Selector from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Common/Selector.svelte';

  export let categories: Categories;

  const investmentAmount = dollarMask(
    $investor?.investment_amount,
    $deal?.currency_symbol
  );

  $: options = categories.all.map(category => ({
    label: category.title,
    value: category.value,
    description: category.description,
  }));

  $: showAcknowledgement = isAcknowledgementRequired(
    categories,
    $caAccreditedCategory,
    $caAccreditedCategory
  );

  let isAccreditedCategoryLoaded = false;

  onMount(() => {
    if (!$caAccreditedCategory) {
      if ($entity.caAccreditedCategory) {
        $caAccreditedCategory = $entity.caAccreditedCategory;
      } else {
        $caAccreditedCategory = options[0]?.value;
      }
    }

    isAccreditedCategoryLoaded = true;

    return () => {
      $caAccreditedCategory = '';
    };
  });

  const onSelect = (event: CustomEvent) => {
    $caAccreditedCategory = event.detail.value;
  };
</script>

<div data-testid="reg-a-form-ca-compliance-component">
  <p
    class="font-inter font-semibold text-base leading-6 tracking-normal text-[--palettes-neutral-800] mb-3"
  >
    Canadian Compliance
  </p>

  <Description
    name="reg-a-form-ca-accredited"
    description="I qualify as an accredited investor"
    drawerHeader="Accredited investor"
  >
    <p slot="tooltip-content">
      Accredited investor: Accredited investors are considered financially
      sophisticated and able to sustain the risk of loss. Most individuals who
      qualify as accredited investors do so based on wealth and income
      thresholds. <button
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
      name={AccreditedName.CA_ACCREDITED_CATEGORY}
      {options}
      value={options.find(option => option.value === $caAccreditedCategory)}
      {onSelect}
    />
  {/if}

  {#if showAcknowledgement}
    <div class="mt-3">
      <Description
        name="reg-a-form-ca-acknowledgement"
        description="and I agree to the risks associated with this investment"
        drawerHeader="Investment risks"
      >
        <div slot="tooltip-content">
          <p>
            Risk of loss - You could lose your entire investment of {investmentAmount}
          </p>
          <p>
            Liquidity risk - You may not be able to sell your investment quickly
            - or at all.
          </p>
          <p>
            Lack of information - You may receive little or no information about
            your investment.
          </p>
          <p>
            Lack of advice - You will not receive advice from the salesperson
            about whether this investment is suitable for you unless the
            salesperson is registered. The salesperson is the person who meets
            with, or provides information to, you about making this investment.
            To check whether the salesperson is registered, go to <button
              type="button"
              class="text-[--toggle-slots-label-color] z-[99]"
              on:mousedown|stopPropagation={() => {
                // This is a workaround to prevent the popover from closing.
                // There is a bug in the popover component in flowbite-svelte
                // that causes it to close when a button is clicked.
                window.open(
                  'https://www.securities-administrators.ca/investor-tools/are-they-registered/',
                  '_blank'
                );
              }}
            >
              aretheyregistered.ca
            </button>
          </p>
        </div>
      </Description>
    </div>
  {/if}
</div>
