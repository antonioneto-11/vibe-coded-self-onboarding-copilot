<script lang="ts">
  import {tick} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import type {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    deal,
    investor,
    legalLimitApplied,
    updateInvestmentAmount,
    dealType,
    openSectionGivenInvestorCheckoutState,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dealExperiments, dealId} from 'Store/InvestorFlowStore';
  import {startInvestorConfirmationExperiment} from 'Utility/investorFlow/investorFlowAPI';
  import {
    entity,
    unsupportedProfileId,
    invalidProfileId,
  } from 'Store/ibex/checkouts/profileStore';
  import type {Entity} from 'Store/investorProfile/entityStore';

  import {cn} from 'Catalyst/cn';
  import {
    updateInvestorProfile,
    isCaCategoryNotSelected,
    disableForCanadianInvestor,
    disableContinueButton,
  } from 'Utility/investorCheckout/investorConfirmation';
  import {formatInvestorConfirmationError} from 'Utility/investorCheckout/errorFormatter';
  import {
    AccreditationTypeValue,
    accreditationCategories,
    accreditationTypes,
    usAccreditedCategory,
    usSubcategorySelected,
    caAccreditedCategory,
    caSubcategorySelected,
    isCaAcknowledgementChecked,
    showAcknowledgementCheckbox,
  } from 'Utility/investorCheckout/investorConfirmation/accreditationOptions';
  import {
    accreditationValidationSchema,
    priorOfferingsSchema,
    regCFValidationSchema,
  } from 'Utility/validations/schemas';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {isCountryBlocked} from 'Utility/checkoutFlow/contactInformation/regionBlocks';
  import {canadianWithUsDealType} from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesCanada';
  import {getCountryCode} from 'Utility/checkoutFlow/investorProfile';
  import {combineIncomeAndNetAssets as combineIncomeAndNetAssetsConfig} from 'Utility/investorCheckout/investorConfirmation/accreditationOptions/replacementConfigs';
  import {COUNTRY_BLOCK_REASON} from 'Types/checkoutFlow/regionBlocks';

  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import RadioInput from 'Components/Common/Form/RadioInput.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import CloseState from 'Components/ibex/checkouts/sections/InvestorConfirmation/CloseState.svelte';
  import RegCfLimits from 'Components/ibex/checkouts/sections/InvestorConfirmation/RegCFLimits.svelte';
  import RegCfLimitModal from 'Components/ibex/checkouts/sections/InvestorConfirmation/RegCfLimitModal.svelte';
  import AccreditationNotAllowed from 'Components/ibex/checkouts/alerts/AccreditationNotAllowed.svelte';
  import UsAccreditedOptions from 'Components/ibex/checkouts/sections/InvestorConfirmation/AccreditedOptions/UsAccreditedOptions.svelte';
  import CaAccreditedOptions from 'Components/ibex/checkouts/sections/InvestorConfirmation/AccreditedOptions/CaAccreditedOptions.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import RegAForm from 'Components/ibex/checkouts/SectionsV2/InvestorConfirmation/RegAForm.svelte';

  export let opened: boolean;
  export let openSection: Function;
  export let scrollToSection: Function;

  let accreditedInvestor: string = '';
  let accreditationCategory: string = '';
  let isLoading: boolean = false;
  let limitModal: boolean = false;
  let investmentLimit: number = null;
  let securitiesLimit: number = null;
  let belowMinimum: boolean = false;
  let isBlockedCountry: boolean = false;
  let experimentStarted: boolean = false;

  const selectedCategory = (
    categories,
    accreditedCategory,
    subcategorySelected
  ) => {
    const isCategoryWithSubcategories = ({value, subcategories}) =>
      value === accreditedCategory && subcategories;
    const categoryWithSubcategories = categories.some(
      isCategoryWithSubcategories
    );

    return categoryWithSubcategories ? subcategorySelected : accreditedCategory;
  };

  $: profileCountryCode = getCountryCode($entity);

  $: if ($entity.countryCode) {
    const {blocked} = isCountryBlocked(
      profileCountryCode,
      COUNTRY_BLOCK_REASON.UK_NON_ACCREDITED_INVESTORS
    );

    isBlockedCountry = blocked;
  }

  // US category only
  $: selectedType = {
    isAccredited: accreditedInvestor === AccreditationTypeValue.ACCREDITED,
    isNotAccredited:
      accreditedInvestor === AccreditationTypeValue.NOT_ACCREDITED,
  };

  const onSubmit = async () => {
    isLoading = true;

    try {
      const investorProfile: Entity = $entity;

      entity.update(entity => {
        // usCategories.additional contains subcategories.
        const usCategoriesWithSubs = usCategories.additional;
        if (usCategoriesWithSubs) {
          entity.usAccreditedCategory = selectedCategory(
            usCategoriesWithSubs,
            $usAccreditedCategory,
            $usSubcategorySelected
          );
        }

        // caCategories.main contains subcategories.
        const caCategoriesWithSubs = caCategories.main;
        if (caCategoriesWithSubs) {
          entity.caAccreditedCategory = selectedCategory(
            caCategoriesWithSubs,
            $caAccreditedCategory,
            $caSubcategorySelected
          );
        }

        // This is a US only option
        if (selectedType.isNotAccredited)
          entity.usAccreditedCategory = AccreditationTypeValue.NOT_ACCREDITED;

        return entity;
      });

      await updateInvestorProfile(
        investorProfile,
        $deal?.raise_type_code as DealRaiseTypeCodes
      );

      limitModal = false;
      $legalLimitApplied = false;
      // allows complete removal of the limit modal when continuing
      tick().then(() => {
        if (!$unsupportedProfileId && !$invalidProfileId)
          openSectionGivenInvestorCheckoutState();
      });
    } catch (error) {
      const formattedError = formatInvestorConfirmationError(error);

      if (formattedError.type === 'investment_limit') {
        investmentLimit = formattedError.investmentLimit;
        securitiesLimit = formattedError.securitiesLimit;
        belowMinimum = formattedError.belowMinimum;
        limitModal = true;
      } else if (formattedError.type === 'validation') {
        // Display validation errors to the user
        if (formattedError.message) {
          alerts.add('danger', formattedError.message);
        } else {
          console.error(error);
          alerts.add(
            'danger',
            'Something went wrong updating accreditation information. Try again.'
          );
        }
      } else {
        console.error(error);
        alerts.add('danger', formattedError.message);
      }
    }
    isLoading = false;
  };

  const limitClose = async (advance: boolean): Promise<void> => {
    if (advance) {
      isLoading = true;
      await updateInvestmentAmount({
        number_of_securities: securitiesLimit,
      });
      await onSubmit();
      $legalLimitApplied = true;
    } else {
      limitModal = false;
    }
  };

  let hasPriorOfferings: boolean;
  let disableContinue: boolean;
  let validationSchema: ValidationSchema;

  // We want to keep this to avoid recomputing all times the $entity changes
  $: entityType = $entity.type;

  $: combineIncomeAndNetAssets =
    $dealType.isRegA &&
    !['assets_individual', 'income_individual'].includes(
      $entity.usAccreditedCategory
    );

  // Get the categories for the entity type, US by default, plus CA if the entity is Canadian
  $: ({usCategories, caCategories} = accreditationCategories(entityType, [
    ...(combineIncomeAndNetAssets ? combineIncomeAndNetAssetsConfig : []),
  ]));

  // Determine if the current accreditation selection is a valid selection
  $: isUsAccreditationSelected = usCategories.all.some(
    ({value}) =>
      value === $usAccreditedCategory || value === $usSubcategorySelected
  );

  // When opening the section will be true if the entity category is an accredited category
  $: entityAccreditationSelected = usCategories.all.some(
    ({value}) => value === $entity.usAccreditedCategory
  );

  // Determine if the entity is a Canadian investor with a valid OCI US deal type
  $: isCanadianInvestor = canadianWithUsDealType(
    profileCountryCode,
    $deal?.raise_type_code as DealRaiseTypeCodes
  );

  let isCanadianDisableContinue: boolean;
  let caCategoryNotSelected: boolean;

  // Continue button - Determines if the continue button should be disabled
  $: {
    const result = disableContinueButton(
      selectedType,
      isUsAccreditationSelected,
      isCanadianDisableContinue,
      $dealType,
      hasPriorOfferings,
      $entity,
      accreditationValidationSchema,
      regCFValidationSchema,
      priorOfferingsSchema
    );

    disableContinue = result.disableContinue;
    validationSchema = result.validationSchema;
  }

  // Continue button - Determines if the continue button should be disabled for Canadian investors
  $: {
    if (isCanadianInvestor) {
      caCategoryNotSelected = isCaCategoryNotSelected(
        $caAccreditedCategory,
        $caSubcategorySelected
      );

      isCanadianDisableContinue = disableForCanadianInvestor(
        isCanadianInvestor,
        $showAcknowledgementCheckbox,
        $isCaAcknowledgementChecked,
        caCategoryNotSelected
      );
    } else {
      // Reset the flag if the investor is not Canadian. This prevents issues when an investor moves between sections
      // and changes their address country from Canada to non-Canada
      isCanadianDisableContinue = false;
    }
  }

  // Compute the selections for the entity
  const computeSelections = (): void => {
    if (
      (!$entity.usAccreditedCategory &&
        ($dealType.isRegD506c || isBlockedCountry)) ||
      entityAccreditationSelected ||
      $entity.usAccreditedCategory === ''
    ) {
      accreditedInvestor = AccreditationTypeValue.ACCREDITED;
      accreditationCategory = $entity.usAccreditedCategory;
    } else {
      accreditedInvestor = AccreditationTypeValue.NOT_ACCREDITED;
    }
  };

  // computes selection once when section is opened
  $: if (opened && !displayRegaAccreditationNew) {
    tick().then(computeSelections);
  }

  // Handle change of accreditation type
  const handleChange = (accreditationType: string): void => {
    if (accreditationType === 'accredited') {
      $entity.usAccreditedCategory = accreditationCategory;
    } else {
      $entity.usAccreditedCategory = accreditationType;
    }

    accreditedInvestor = accreditationType;
  };

  $: accreditationOptions = accreditationTypes($dealType);

  $: displaySteppedNavigation = $dealExperiments.displaySteppedNavigation;
  $: displayRegaAccreditationNew = $dealExperiments.displayRegaAccreditationNew;

  $: disableSubmit = disableContinue || isLoading;
  $: showNotice = !!$invalidProfileId || !!$unsupportedProfileId;

  const startExperiments = async (): Promise<void> => {
    if (experimentStarted || !$dealId || !$investor?.id) return;

    await startInvestorConfirmationExperiment($dealId, $investor.id);
    experimentStarted = true;
  };
</script>

{#if opened}
  {#await startExperiments() then}
    <SlideWrapper on:introend={() => scrollToSection()}>
      <div class="investor-confirmation" data-testid="investor-confirmation">
        {#if displayRegaAccreditationNew}
          <div class="my-3" class:!my-0={displaySteppedNavigation}>
            <RegAForm
              bind:accreditedInvestor
              bind:accreditationCategory
              {isCanadianInvestor}
              {combineIncomeAndNetAssets}
              onChange={handleChange}
              {disableSubmit}
              {showNotice}
              {validationSchema}
              {onSubmit}
            />
          </div>
        {:else}
          <div
            class="accreditation-text accreditation-description"
            class:pt-0={displaySteppedNavigation}
          >
            <div class="accreditation-text-title">US Compliance</div>
            Please select one:
          </div>
          <Form
            on:submit={onSubmit}
            {validationSchema}
            data-testid="accredited-category-form"
            class={cn(displaySteppedNavigation && 'mb-0')}
          >
            <div class="initial-options">
              {#each accreditationOptions as accreditationType}
                <div class="radio-container">
                  <!-- bind isn't used on group so that reactive DOM changes are triggered with handleChange -->
                  <RadioInput
                    name="accreditedInvestor"
                    label={accreditationType.label}
                    value={accreditationType.value}
                    on:change={() => handleChange(accreditationType.value)}
                    group={accreditedInvestor}
                    required
                  />
                  {#if accreditationType.tooltipTemplate}
                    <Tooltip
                      tooltipText={accreditationType.tooltipTemplate}
                      position="bottom-right"
                    >
                      <HelpCircle />
                    </Tooltip>
                  {/if}
                </div>
              {/each}
            </div>
            <!-- US options. We show the categories to determine if a US investor is accredited or not -->
            {#if selectedType.isAccredited}
              <UsAccreditedOptions categories={usCategories} />
            {:else}
              {#if $dealType.isRegD506c}
                <SlideWrapper>
                  <AccreditationNotAllowed
                    message={`${$deal.title} is limited to accredited investors only.`}
                  />
                </SlideWrapper>
              {/if}
              {#if $dealType.isRegCf}
                <SlideWrapper>
                  <RegCfLimits
                    profileStore={entity}
                    bind:hasPriorOfferings
                    {isBlockedCountry}
                  />
                </SlideWrapper>
              {/if}
              {#if $dealType.isRegA}
                <SlideWrapper>
                  <div class="notice-container">
                    <div
                      class="accreditation-text accreditation-text--tooltip"
                      data-testid="not-accredited-tooltip"
                    >
                      By clicking Continue, the investor confirms they are
                      within their investment limit
                    </div>
                    <Tooltip
                      tooltipText="A non-accredited investor can purchase no more than 10% of the greater of the person's, alone or together with a spouse, annual income or net worth (excluding the value of the person's primary residence and any loans secured by the residence) for a Regulation A offering in a year."
                      position="bottom-right"
                    >
                      <HelpCircle />
                    </Tooltip>
                  </div>
                </SlideWrapper>
              {/if}
            {/if}

            <!-- Canadian options. We show the categories to determine if a CA investor is accredited or not -->
            {#if isCanadianInvestor}
              <div
                class="accreditation-text accreditation-description accreditation-border"
              >
                <div
                  class="accreditation-text-title"
                  data-testid="canadian-compliance-title"
                >
                  Canadian Compliance
                </div>
                Please select one:
              </div>
              <CaAccreditedOptions categories={caCategories} />
            {/if}
            {#if showNotice}
              <div class="py-3"><LocalAlert /></div>
            {/if}
            <div
              class="continue-container"
              class:p-0={displaySteppedNavigation}
            >
              {#if isCanadianInvestor}
                <div
                  class="canadian-disclaimer"
                  data-testid="canadian-disclaimer-container"
                >
                  Investor must meet at least one of the above criteria to be
                  eligible to invest in this offering.
                </div>
              {/if}

              <CatalystStyleOverwrite>
                <Button
                  type="submit"
                  class="w-full"
                  data-testid="continue-button"
                  id="continue-button"
                  label="Continue"
                  disabled={disableSubmit}
                />
              </CatalystStyleOverwrite>
            </div>
          </Form>
        {/if}
      </div>
    </SlideWrapper>
    <RegCfLimitModal
      close={limitClose}
      isOpen={limitModal}
      {investmentLimit}
      {belowMinimum}
      {isLoading}
    />
  {/await}
{:else}
  <CloseState {openSection} />
{/if}

<style lang="postcss">
  .accreditation-text {
    display: inline-block;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
    padding-top: 2rem;
    padding-bottom: 1.5rem;
  }

  .accreditation-text-title {
    font-weight: 700;
    padding-bottom: 0.8rem;
  }

  .accreditation-text--tooltip {
    margin: 0.095rem 0.185rem 0 0;
  }

  .accreditation-border {
    width: 100%;
    border-top: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-150, #d0d5dd));
  }

  .accreditation-description {
    padding-top: 1rem;
    padding-bottom: 1.5rem;
  }

  .continue-container {
    padding-bottom: 1rem;
  }

  .canadian-disclaimer {
    font-family: 'Avenir Next', sans-serif;
    font-weight: 500;
    font-style: italic;
    font-size: 14px;
    line-height: 15px;
    margin-bottom: 5px;
    padding-top: 10px;
    padding-bottom: 20px;
    color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
  }

  .radio-container {
    margin-bottom: 1rem;

    & :global(.form-check-label) {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));
    }
  }

  .radio-container {
    display: flex;
    align-items: center;

    & :global(label) {
      margin-right: 0.185rem;
    }
  }

  :global(.export-icon) {
    margin-left: 0.655rem;
  }

  .notice-container {
    display: flex;
    align-items: center;
  }
</style>
