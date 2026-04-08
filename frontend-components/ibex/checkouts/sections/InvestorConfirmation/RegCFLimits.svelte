<script lang="ts">
  import isMobile from 'is-mobile';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import Checkbox from 'Components/Common/Form/Checkbox.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';
  import type {BaseEntity} from 'Store/investorProfile/entityStore';
  import type {Writable} from 'svelte/store';
  import AccreditationNotAllowed from 'Components/ibex/checkouts/alerts/AccreditationNotAllowed.svelte';
  import {dollarMaskOption} from 'Utility/formatters/mask';
  import {getPaddingClass} from 'Catalyst/components/ThemeContext';

  export let profileStore: Writable<BaseEntity>;
  export let hasPriorOfferings: boolean;
  export let isBlockedCountry: boolean = false;

  const REG_CF_SEC_LINK =
    'https://www.sec.gov/oiea/investor-alerts-bulletins/ib-crowdfunding#:~:text=If%20both%20your%20annual%20income,but%20not%20to%20exceed%20%24124%2C000';

  const investorName: string = `${$profileStore.firstName} ${$profileStore.lastName}`;
  let priorOfferingsCheckbox: boolean =
    !!$profileStore.regCFPriorOfferingsAmount;

  let incomeMaskedValue: string = String($profileStore.income || '');
  let netWorthMaskedValue: string = String($profileStore.netWorth || '');
  let regCFPriorOfferingsAmountMaskedValue: string = String(
    $profileStore.regCFPriorOfferingsAmount || ''
  );

  $: $profileStore.income = Number(incomeMaskedValue);
  $: $profileStore.netWorth = Number(netWorthMaskedValue);
  $: $profileStore.regCFPriorOfferingsAmount = Number(
    regCFPriorOfferingsAmountMaskedValue
  );

  $: hasPriorOfferings = priorOfferingsCheckbox;

  $: if (!priorOfferingsCheckbox) {
    regCFPriorOfferingsAmountMaskedValue = '';
  }

  $: paddingClass = getPaddingClass();
  $: showMobileStyles = isMobile();
</script>

<div data-testid="reg-cf-investment-limits-container">
  {#if !isBlockedCountry}
    <div
      class="accreditation-text {showMobileStyles ? 'mb-10' : 'mb-4'}"
      data-testid="reg-cf-notice-container"
    >
      <h6>
        Investment Limit Calculation
        <Tooltip
          position="bottom"
          tooltipTextTestId="reg-cf-investment-tooltip"
          tooltipText={`For additional details on how investment limits are calculated, visit the <a href="${REG_CF_SEC_LINK}" target="_blank">SEC.gov</a> website.`}
        >
          <HelpCircle />
        </Tooltip>
      </h6>
      <div>
        The amount of money that can be invested in Regulation Crowdfunding is
        limited by law. It is necessary to collect the following numbers to
        calculate your investment limit.
      </div>
    </div>

    <div class="mb-3">
      <MaskedInput
        name="income"
        iMaskOptions={dollarMaskOption()}
        showPlaceholder={!showMobileStyles}
        {...showMobileStyles ? {label: 'Income'} : {placeholder: 'Income'}}
        bind:value={incomeMaskedValue}
        unmask={true}
      />
    </div>
    <div class="mb-4">
      <MaskedInput
        name="netWorth"
        iMaskOptions={dollarMaskOption()}
        showPlaceholder={!showMobileStyles}
        {...showMobileStyles
          ? {label: 'Net Worth'}
          : {placeholder: 'Net Worth'}}
        bind:value={netWorthMaskedValue}
        unmask={true}
      >
        <div class="mr-2" slot="suffix">
          <Tooltip
            position="bottom-right"
            tooltipText="An investor's Net Worth is the sum of all assets (not including a primary residence) less any liabilities."
          >
            <HelpCircle />
          </Tooltip>
        </div>
      </MaskedInput>
    </div>
    <div
      class="prior-offering-checkbox {paddingClass}"
      id="prior-offering-checkbox"
    >
      <Checkbox
        bind:isChecked={priorOfferingsCheckbox}
        label={`${investorName} has invested in other Regulation Crowdfunding offerings in the last 12 months`}
        name="reg-cf-prior-offerings-checkbox"
      />
    </div>
    {#if priorOfferingsCheckbox}
      <div class="mb-3">
        <MaskedInput
          name="regCFPriorOfferingsAmount"
          iMaskOptions={dollarMaskOption()}
          showPlaceholder={!showMobileStyles}
          {...showMobileStyles
            ? {label: 'Amount Invested'}
            : {placeholder: 'Amount Invested'}}
          bind:value={regCFPriorOfferingsAmountMaskedValue}
          unmask={true}
        />
      </div>
    {/if}
  {:else}
    <AccreditationNotAllowed
      message="Only accredited investors in this region are eligible to invest in this offering."
    />
  {/if}
</div>

<style lang="postcss">
  .accreditation-text {
    display: inline-block;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-775, #344054));

    & h6 {
      font-weight: 600;
      font-size: 0.875rem;
    }
  }

  #prior-offering-checkbox {
    & :global(.checkbox-container .checkmark:after) {
      left: 0.275rem;
      top: 0.04rem;
      width: 0.375rem;
      height: 0.625rem;
      border-color: #1570ef;
      border-radius: 0.065rem;
      border-width: 0 0.125rem 0.125rem 0;
      -webkit-transform: rotate(45deg);
      -ms-transform: rotate(45deg);
      transform: rotate(45deg);
    }

    & :global(.checkbox-container input:checked ~ .checkmark) {
      border: 0.065rem solid #1570ef;
    }

    & :global(.checkmark) {
      top: 0.125rem;
    }
  }
</style>
