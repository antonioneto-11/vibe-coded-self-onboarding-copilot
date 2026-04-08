<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import RegionSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import type {Company} from 'Utility/companies/entity';
  import type {Address} from 'Types/address';
  import {onSubmit, validationSchema} from 'Utility/companies/billing/billing';
  import {setOrRemoveSchemaRule} from 'Utility/validations/utils';
  import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';
  import {get} from 'svelte/store';
  import {
    companyEntity,
    currentCompany,
    currentCompanyBillingAddress,
    editingFormStore,
  } from 'Store/companiesStore';
  import SelectCountryPrefix from 'Components/Common/SelectCountryPrefix/SelectCountryPrefix.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import HorizontalInputLabel from 'Components/Common/Form/HorizontalInputLabel.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import FloatingFormActions from 'Catalyst/components/FloatingFormActions/FloatingFormActions.svelte';

  export let company: Company = {
    name: '',
    telephone: '',
    addresses_attributes: [],
  };

  let action: string = '';
  const isLoading: boolean = false;
  let formEl: SvelteComponentTyped;
  let hasRegions: boolean = false;
  let addressAttributes: Address = {
    id: '',
    country_abbreviate: '',
    street: '',
    address_line_2: '',
    city: '',
    state_abbreviate: '',
    postal_code: '',
    kind: 'issuer_registered_business_address',
  };

  $: countryCode = <string>addressAttributes.country_abbreviate;
  $: if (addressAttributes.state_abbreviate) {
    hasRegions = true;
  }

  $: setOrRemoveSchemaRule(
    validationSchema,
    hasRegions,
    'company.addresses_attributes.0.state_abbreviate',
    'required|label:[state/ province/ region]'
  );

  $: setOrRemoveSchemaRule(
    validationSchema,
    !!countryCode && countryRequiresPostalCode(countryCode),
    'company.addresses_attributes.0.postal_code',
    'required|label:[zip/ postal code]'
  );

  onMount(() => {
    if (!isEmpty()) {
      action = 'edit';
      if (
        company?.addresses_attributes.length ||
        $currentCompanyBillingAddress[0]
      ) {
        addressAttributes = {...$currentCompanyBillingAddress[0]};
      }
    }
    addAddressValidation();
  });

  const formId = 'company-billing-form';

  const isEmpty = (): boolean =>
    company.id === null || company.id === undefined;

  const addAddressValidation = () => {
    if (action === 'edit' && !company?.addresses_attributes.length) {
      return;
    }

    validationSchema['company.addresses_attributes.0.country_abbreviate'] =
      'required|label:[country]';
    validationSchema['company.addresses_attributes.0.street'] =
      'required|label:[address]';
    validationSchema['company.addresses_attributes.0.city'] =
      'required|label:[city]';
    if (countryRequiresPostalCode(countryCode)) {
      validationSchema['company.addresses_attributes.0.postal_code'] =
        'required|label:[zip/ postal code]';
    }
  };

  const countryChange = (event: CustomEvent): void => {
    if (countryCode !== event?.detail?.countryCode) {
      addressAttributes.state_abbreviate = '';
      formEl.resetErrors();
    }

    countryCode = event?.detail?.countryCode;
    hasRegions = event?.detail?.hasRegions;
  };

  const reloadInfo = async (): Promise<void> => {
    const companyStored = get(currentCompany);
    $companyEntity = {
      ...$companyEntity,
      billing_name: companyStored.billing_name,
      billing_email: companyStored.billing_email,
      telephone: companyStored.telephone,
    };
    addressAttributes = {...$currentCompanyBillingAddress[0]};
    editingFormStore.set(false);
  };

  const handleInput = () => {
    editingFormStore.set(true);
  };

  const handleSubmit = (event: CustomEvent) => {
    editingFormStore.set(false);
    onSubmit(event);
  };
</script>

<div style={$newStyleStore ? '' : 'margin-top: 1.875rem;'}>
  <Form
    {validationSchema}
    returnEmptyData={action === 'edit'}
    groupData
    bind:this={formEl}
    on:submit={handleSubmit}
    on:input={handleInput}
    id={formId}
  >
    {#if !$newStyleStore}
      <div class="company-header separator">
        <div class="header-text">
          <h2 class="title">Billing</h2>
          <p class="subtitle">Enter your company billing details.</p>
        </div>
        <div class="header-buttons">
          <div
            class="btn btn-outline-primary"
            use:accessibilityClick={reloadInfo}
            on:keydown={() => {
              reloadInfo();
            }}
            role="button"
            tabindex="0"
          >
            Cancel
          </div>
          <Button label="Save" class="btn-primary" {isLoading} />
        </div>
      </div>
    {/if}
    <div class="billing-form-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel
        label="Bill to"
        description="Invoices will be billed to this name"
      />
      <div class="form-field">
        <Input
          name="company.billing_name"
          type="text"
          placeholder="Enter billing name"
          bind:value={company.billing_name}
          newLayout
        />
      </div>
    </div>

    <div class="billing-form-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel
        label="Email"
        description="Invoices will be sent to this email"
      />
      <div class="form-field">
        <Input
          name="company.billing_email"
          type="email"
          placeholder="Your company's billing email address"
          bind:value={company.billing_email}
          newLayout={true}
        />
      </div>
    </div>

    <div class="billing-form-row single-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="Phone Number" />
      <div class="form-field">
        <div class={$newStyleStore ? 'new-phone-container' : 'phone-container'}>
          <SelectCountryPrefix
            name="company.billing_number_prefix"
            placeholder={$newStyleStore ? '' : 'Select'}
            bind:value={company.billing_number_prefix}
            on:focusout={handleInput}
          />
          <input
            name="company.telephone"
            placeholder="Phone number"
            type="text"
            bind:value={company.telephone}
            data-testid="input-company.telephone"
          />
        </div>
      </div>
    </div>

    <div class="billing-form-row single-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="Country" />
      <div class="form-field">
        <CountrySelect
          name="company.addresses_attributes.0.country_abbreviate"
          placeholder="Select country..."
          on:change={countryChange}
          bind:value={addressAttributes.country_abbreviate}
          newLayout={true}
          on:focusout={handleInput}
        />
      </div>
    </div>

    <div class="billing-form-row single-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="State / province" />
      <div class="form-field">
        <RegionSelect
          name="company.addresses_attributes.0.state_abbreviate"
          placeholder="Select state/ province/ region..."
          {countryCode}
          disabled={!hasRegions}
          bind:value={addressAttributes.state_abbreviate}
          newLayout={true}
          on:focusout={handleInput}
        />
      </div>
    </div>

    <div class="billing-form-row single-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="City" />
      <div class="form-field">
        <Input
          name="company.addresses_attributes.0.city"
          placeholder="City"
          type="text"
          bind:value={addressAttributes.city}
          newLayout={true}
        />
      </div>
    </div>

    <div class="billing-form-row single-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="Zip / postal Code" />
      <div class="form-field">
        <Input
          name="company.addresses_attributes.0.postal_code"
          placeholder="Zip/Postal Code"
          type="text"
          bind:value={addressAttributes.postal_code}
          newLayout={true}
        />
      </div>
    </div>

    <div class="billing-form-row" class:separator={!$newStyleStore}>
      <HorizontalInputLabel label="Address" />
      <div class="form-field">
        <div style="margin-bottom: -0.5rem;">
          <Input
            name="company.addresses_attributes.0.street"
            placeholder="Address Line 1"
            type="text"
            bind:value={addressAttributes.street}
            newLayout={true}
          />
        </div>
        <div style="margin-bottom: -1.5rem;">
          <Input
            name="company.addresses_attributes.0.address_line_2"
            placeholder="Address Line 2"
            type="text"
            bind:value={addressAttributes.address_line_2}
            newLayout={true}
          />
        </div>
      </div>
    </div>

    <input
      type="hidden"
      name="company.addresses_attributes.0.id"
      value={addressAttributes.id}
    />
    <input
      type="hidden"
      name="company.addresses_attributes.0.kind"
      value={addressAttributes.kind}
    />
    {#if !$newStyleStore}
      <div class="footer-buttons">
        <div
          class="btn mx-2 btn-outline-primary"
          use:accessibilityClick={reloadInfo}
          on:keydown={() => {
            reloadInfo();
          }}
          role="button"
          tabindex="0"
        >
          Cancel
        </div>
        <Button label="Save" class="btn-primary" {isLoading} />
      </div>
    {/if}
  </Form>
</div>

{#if $newStyleStore}
  <CatalystApp>
    {#if $editingFormStore}
      <FloatingFormActions
        class="fixed bottom-6"
        primaryLabel="Save"
        primaryType="submit"
        {formId}
        secondaryAction
        on:secondary-action={() => reloadInfo()}
        secondaryLabel="Cancel"
      />
    {/if}
  </CatalystApp>
{/if}

<style lang="postcss">
  .company-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .title {
    font-size: Inter;
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .subtitle {
    color: #667085;
    font-weight: 400;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 1.25rem;
  }

  .separator {
    margin-bottom: 1.25rem;
    border-bottom: 1px solid #eaecf0;
  }

  .billing-form-row {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
  }

  .form-field {
    flex: 1;
    max-width: 32rem;
  }

  .footer-buttons {
    display: flex;
    justify-content: right;
  }

  .phone-container {
    display: flex;
    align-items: center;
    margin-bottom: 1rem;
    height: 2.75rem;
    padding-right: 0.875rem;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    box-sizing: border-box;
    box-shadow: 0px 1px 2pxrgba (16, 24, 40, 0.05);
    border-radius: 0.25rem;
    transition:
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;

    & input {
      background: #ffffff !important;
      border: none !important;
      margin-left: 8px !important;
      width: 100%;

      &:focus {
        box-shadow: 0px 0px 0px 0px #fff;
      }
    }
  }

  .new-phone-container {
    display: flex;
    align-items: center;
    align-self: stretch;
    border-radius: 0.25rem;
    border: 1px solid var(--Gray-300, #d0d5dd);
    background: var(--white, #fff);
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    margin-bottom: 1.5rem;

    & input {
      border: none;
      margin-left: 0.5rem;
      width: 100%;
      border-radius: 0.25rem;

      &:focus {
        box-shadow: 0px 0px 0px 0px #fff;
      }
    }
  }
</style>
