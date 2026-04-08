<script lang="ts">
  import {onMount} from 'svelte';

  import type {ValidationSchema} from 'Utility/validations/types';

  import {entity} from 'Store/ibex/checkouts/profileStore';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';

  import {
    AccreditationTypeValue,
    accreditationCategories,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {
    withoutSubcategories as withoutSubcategoriesConfig,
    combineIncomeAndNetAssets as combineIncomeAndNetAssetsConfig,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/replacementConfigs';

  import ToggleSelect from 'Catalyst/components/ToggleSelect/ToggleSelect.svelte';
  import Accredited from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Accredited.svelte';
  import CaCompliance from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/CaCompliance.svelte';
  import NonAccredited from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/NonAccredited.svelte';
  import Notice from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/Notice.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';

  export let accreditedInvestor: string;
  export let accreditationCategory: string;
  export let isCanadianInvestor: boolean;
  export let combineIncomeAndNetAssets: boolean;

  export let onChange: (value: string) => void;
  export let disableSubmit: boolean;
  export let showNotice: boolean;
  export let validationSchema: ValidationSchema;

  export let onSubmit: (event: Event) => void;

  const accreditedThreshold = 100000;

  const options = [
    {label: 'Non-Accredited', value: AccreditationTypeValue.NOT_ACCREDITED},
    {label: 'Accredited', value: AccreditationTypeValue.ACCREDITED},
  ];

  const handleChange = (event: Event) => {
    const target = event.target as HTMLInputElement;
    onChange(target.value);
  };

  onMount(() => {
    if ($entity.usAccreditedCategory === null) {
      accreditedInvestor =
        $investor.investment_amount > accreditedThreshold
          ? AccreditationTypeValue.ACCREDITED
          : AccreditationTypeValue.NOT_ACCREDITED;
    } else if (
      $entity.usAccreditedCategory === AccreditationTypeValue.NOT_ACCREDITED
    ) {
      accreditedInvestor = AccreditationTypeValue.NOT_ACCREDITED;
    } else {
      accreditedInvestor = AccreditationTypeValue.ACCREDITED;
      accreditationCategory = $entity.usAccreditedCategory;
    }
  });

  $: ({usCategories, caCategories} = accreditationCategories($entity.type, [
    ...withoutSubcategoriesConfig,
    ...(combineIncomeAndNetAssets ? combineIncomeAndNetAssetsConfig : []),
  ]));
</script>

{#if isCanadianInvestor}
  <p
    class="font-inter font-semibold text-base leading-6 tracking-normal text-[--palettes-neutral-800] mb-3"
  >
    US Compliance
  </p>
{/if}

<ToggleSelect
  name="investor-confirmation"
  {options}
  class="w-full [&>*]:w-[50%]"
  value={accreditedInvestor}
  on:change={handleChange}
  data-testid="reg-a-form-toggle-select"
/>

<Form on:submit={onSubmit} {validationSchema}>
  <div class="mt-4" data-testid="reg-a-form">
    {#if accreditedInvestor === AccreditationTypeValue.ACCREDITED}
      <Accredited categories={usCategories} />
    {:else}
      <NonAccredited />
    {/if}
  </div>

  {#if isCanadianInvestor}
    <div class="mt-8">
      <CaCompliance categories={caCategories} />
    </div>
  {/if}

  {#if showNotice}
    <div class="mt-4">
      <Notice />
    </div>
  {/if}

  <CatalystStyleOverwrite>
    <Button
      data-testid="reg-a-form-confirm-button"
      type="submit"
      class="w-full mt-8"
      label="Confirm"
      disabled={disableSubmit}
    />
  </CatalystStyleOverwrite>
</Form>
