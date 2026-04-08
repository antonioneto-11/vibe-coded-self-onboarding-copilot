<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import RegionSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import ColorPicker from 'Components/Common/Form/ColorPicker.svelte';
  import FileInput from 'Components/Common/Form/FileInput/FileInput.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import TextArea from 'Components/Common/Form/TextArea.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    dealSetup,
    userCompanies,
  } from 'Store/deals/SelfOnboarding/BasicInformationStore';
  import {
    ENTITY_TYPE,
    EQUITY_HOLDER,
    createEntity,
    editEntity,
  } from 'Utility/companies/entity';
  import type {ValidationSchema} from 'Utility/validations/types';
  import {setOrRemoveSchemaRule} from 'Utility/validations/utils';
  import type {Company, AddressesAttributes} from 'Utility/companies/entity';
  import type {Address} from '../../types/address';
  import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';

  export let company: Company = {
    name: '',
    telephone: '',
    addresses_attributes: [],
  };
  export let title: string = 'New Entity';
  export let icon: string = '';
  export let forDeal: boolean = false;

  let action: string = '';
  let isLoading: boolean = false;
  let isOpen: boolean = false;
  $: countryCode = <string>addressAttributes.country_abbreviate;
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
  const formData: FormData = new FormData();
  let formEl: SvelteComponentTyped;
  let modalEl: SvelteComponentTyped;

  $: canDeleteLogo = <boolean>(company?.logo_file_name?.length > 0);
  $: canDeleteBanner = <boolean>(company?.banner_file_name?.length > 0);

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

  const validationSchema: ValidationSchema = {
    'company.entity': 'required|label:[entity type]',
    'company.name': 'required|label:[name]',
    'company.equity_holder': 'required|label:[equity holder]',
    'company.reply_email': 'optional|email|label:[email]',
    'company.company_url': 'optional|url|label:[company url]',
    'company.primary_color': 'optional|hexCode|label:[primary color]',
  };

  onMount(() => {
    if (!isEmpty()) {
      action = 'edit';
      company['entity_label'] = ENTITY_TYPE.find(
        entity => entity.value === company.entity
      )?.label;
      company['equity_holder_label'] = EQUITY_HOLDER.find(
        equity_holder => equity_holder.value === company.equity_holder
      )?.label;

      if (company?.addresses_attributes.length) {
        addressAttributes = company.addresses_attributes[0];
      }
    }
    addAddressValidation();
  });

  const isEmpty = (): boolean =>
    company.id === null || company.id === undefined;

  const isObject = (value: string | object | unknown): boolean =>
    typeof value === 'object' && !(value instanceof File || value === null);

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

  const toggleModal = (state: boolean): void => {
    formEl.resetErrors();
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const countryChange = (event: CustomEvent): void => {
    if (countryCode !== event?.detail?.countryCode) {
      addressAttributes.state_abbreviate = '';
      formEl.resetErrors();
    }

    countryCode = event?.detail?.countryCode;
    hasRegions = event?.detail?.hasRegions;
  };

  const objectToFormData = (data: object, parentKey?: string): void => {
    Object.entries(data).forEach(([key, value]) => {
      const keyWithParent = parentKey ? `${parentKey}[${key}]` : key;

      if (isObject(value)) {
        objectToFormData(value, keyWithParent);
      } else {
        formData.append(keyWithParent, value);
      }
    });
  };

  const updateSelfOnboardingStore = (
    company: Company,
    addresses: AddressesAttributes
  ): void => {
    userCompanies.addCompany({
      id: company?.id,
      name: company?.name,
      addresses,
    });

    dealSetup.updateSetup({
      company_id: company?.id,
      company_name: company?.name,
      telephone: company?.telephone,
      address: {
        country_abbreviate: addresses?.[0]?.country_abbreviate,
        street: addresses?.[0]?.street,
        address_line_2: addresses?.[0]?.address_line_2,
        city: addresses?.[0]?.city,
        state_abbreviate: addresses?.[0]?.state_abbreviate,
        postal_code: addresses?.[0]?.postal_code,
      },
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleResponse = async (data: FormData): Promise<any> => {
    if (action === 'edit') {
      return await editEntity(data, company.id);
    }

    return await createEntity(data, forDeal);
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    isLoading = true;

    if (event?.detail?.isValid) {
      objectToFormData(event?.detail?.data);

      try {
        const response = await handleResponse(formData);
        if (response) {
          if (forDeal) {
            updateSelfOnboardingStore(
              response.company,
              response.addresses_attributes
            );
            toggleModal(false);
            alerts.add('success', response.message, true, true);
            return;
          }

          window.location.href = response.redirectUrl;
        }
      } catch (error) {
        toggleModal(false);
        alerts.add('danger', error.message, true, true);
      }
    } else {
      modalEl.scrollToTop();
    }

    isLoading = false;
  };
</script>

<button
  type="button"
  class={`btn ${$$props.class}`}
  on:click={() => toggleModal(true)}
  data-testid="entity-button"
>
  {#if icon}
    <i class={icon} data-testid="entity-button-icon" />
  {/if}

  {title}
</button>

<Form
  {validationSchema}
  returnEmptyData={action === 'edit'}
  groupData
  on:submit={onSubmit}
  bind:this={formEl}
>
  <Modal
    centered
    large
    {isOpen}
    close={() => toggleModal(false)}
    id="newEntityModal"
    class="text-left"
    bind:this={modalEl}
  >
    <div slot="title">
      <h4 class="modal-title font-weight-bold" id="modalTitle">
        {#if action === 'edit'}
          <span class="text-neutral">Edit</span>
          <span class="text-muted">{company.name}</span>
        {:else}
          <span class="text-neutral">New</span>
          <span class="text-muted">Entity</span>
        {/if}
      </h4>
    </div>
    <div slot="content">
      <Select
        defaultFirst
        name="company.entity"
        label="Entity Type"
        items={ENTITY_TYPE}
        labelField="label"
        valueField="value"
        bind:value={company.entity}
        bind:selectedLabel={company.entity_label}
      />

      <Input
        name="company.name"
        type="text"
        label="Entity Name"
        placeholder="Enter the entity name"
        bind:value={company.name}
      />

      <Input
        name="company.reply_email"
        type="email"
        label="Entity Email"
        placeholder="Your company's email address"
        bind:value={company.reply_email}
      />

      <input
        type="hidden"
        name="company.addresses_attributes.0.id"
        value={addressAttributes.id}
      />

      <CountrySelect
        name="company.addresses_attributes.0.country_abbreviate"
        label="Country"
        placeholder="Select country..."
        on:change={countryChange}
        bind:value={addressAttributes.country_abbreviate}
      />

      <Input
        name="company.addresses_attributes.0.street"
        type="text"
        label="Address Line 1"
        bind:value={addressAttributes.street}
      />

      <Input
        name="company.addresses_attributes.0.address_line_2"
        type="text"
        label="Address Line 2"
        bind:value={addressAttributes.address_line_2}
      />

      <Input
        name="company.addresses_attributes.0.city"
        type="text"
        label="City"
        bind:value={addressAttributes.city}
      />

      <RegionSelect
        name="company.addresses_attributes.0.state_abbreviate"
        label="State/ Province/ Region"
        placeholder="Select state/ province/ region..."
        {countryCode}
        disabled={!hasRegions}
        bind:value={addressAttributes.state_abbreviate}
      />

      <Input
        name="company.addresses_attributes.0.postal_code"
        type="text"
        label="Zip/ Postal Code"
        bind:value={addressAttributes.postal_code}
      />

      <Input
        name="company.telephone"
        type="text"
        label="Phone Number"
        bind:value={company.telephone}
      />

      <input
        type="hidden"
        name="company.addresses_attributes.0.kind"
        value={addressAttributes.kind}
      />

      <Select
        name="company.equity_holder"
        defaultFirst
        label="Equity Holder"
        helpText="Equity holders of this entity will be referred to by this term"
        items={EQUITY_HOLDER}
        labelField="label"
        valueField="value"
        bind:value={company.equity_holder}
        bind:selectedLabel={company.equity_holder_label}
      />

      <TextArea
        name="company.description"
        label="Entity Description"
        rows={5}
        placeholder="Enter a short description that equity holders will see"
        bind:value={company.description}
      />

      <FileInput
        name="company.logo_image"
        label="Entity Logo"
        accept="image/*"
        canDelete={canDeleteLogo}
        toggleLabel="Delete current logo"
        toggleName="company.delete_logo"
        bind:checked={company.delete_logo}
      />

      <FileInput
        name="company.banner_image"
        label="Entity Portal Banner"
        accept="image/*"
        canDelete={canDeleteBanner}
        toggleLabel="Delete current banner image"
        toggleName="company.delete_banner"
        bind:checked={company.delete_banner}
      />

      <Input
        name="company.company_url"
        type="text"
        label="Company URL"
        placeholder="Your company's URL"
        bind:value={company.company_url}
      />

      <p class="font-weight-bold mb-2">Colors</p>

      <ColorPicker
        name="company.primary_color"
        placeholder="#29A39B"
        label="Primary Color"
        labelClass="text-sm"
        helpText="Enter a 6-digit hexadecimal value to indicate your brand primary color. This color will be used throughout the platform for links, buttons, and other elements specific to your company's presence. Leave the field blank to use Platform defaults."
        bind:value={company.primary_color}
      />
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link"
        on:click={() => toggleModal(false)}>Cancel</button
      >
      <Button
        label={action === 'edit' ? 'Save Changes' : 'Create Entity'}
        class="btn-primary"
        {isLoading}
      />
    </div>
  </Modal>
</Form>
