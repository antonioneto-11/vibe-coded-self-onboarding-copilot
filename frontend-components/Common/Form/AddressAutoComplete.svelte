<script lang="ts">
  import isMobile from 'is-mobile';
  import {onMount, createEventDispatcher, getContext, tick} from 'svelte';
  import type {Writable} from 'svelte/store';

  import AddressInput from 'Catalyst/components/AddressInput/AddressInput.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import FormControl from 'Catalyst/components/FormControl/FormControl.svelte';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';

  import type {Entity} from 'Store/investorProfile/entityStore';
  import type {Country, Region} from 'Utility/CountryRegion';
  import type {FieldsSetter, Obj} from '@felte/common';
  import {extractAddress} from 'Utility/geocoder/extractAddress';
  import {
    getCountries,
    getCountryRegionNames,
    getRegions,
  } from 'Utility/CountryRegion';
  import {getField, getFieldName} from 'Utility/validations/utils';
  import {getGapClass} from 'Catalyst/components/ThemeContext';

  export let store: Writable<Entity>;
  export let disableFields = false;
  export let errorList: Writable<Object>;
  export let prefix: string = '';

  const dispatch = createEventDispatcher<{
    change: void;
  }>();

  const formManagerContext = getContext<{
    setFields: FieldsSetter<Obj, string>;
  }>('formManager');

  const setRegions = async () => {
    regions = await getRegions(currentCountry.value);
  };

  let elm: HTMLInputElement;
  let showManualAddressInput = false;
  let countries: Country[] = [{code: '', country: '', hasRegions: false}];
  let regions: Region[] = [{code: '', region: ''}];
  let currentCountry = {value: '', label: ''};
  let currentRegion = {value: '', label: ''};
  let currentAddress = {
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    countryCode: '',
    regionCode: '',
  };

  onMount(async () => {
    countries = await getCountries();
    await setCurrentAddress();

    if (currentAddress.addressLine1) {
      syncStore();
    }
  });

  $: if (!$store.countryCode) {
    currentCountry = {value: '', label: ''};
    currentRegion = {value: '', label: ''};
  }

  const setCurrentAddress = async () => {
    const countryRegionNames = await getCountryRegionNames(
      $store.countryCode,
      $store.regionCode
    );
    currentCountry = {
      value: $store.countryCode,
      label: countryRegionNames.countryName,
    };
    currentRegion = {
      value: $store.regionCode,
      label: countryRegionNames.regionName,
    };
    currentAddress = {
      addressLine1: $store.addressLine1,
      addressLine2: $store.addressLine2,
      city: $store.city,
      postalCode: $store.postalCode,
      countryCode: $store.countryCode,
      regionCode: $store.regionCode,
    };
  };

  const syncStore = () => {
    store.update(prev => ({
      ...prev,
      addressLine1: currentAddress.addressLine1,
      addressLine2: currentAddress.addressLine2,
      city: currentAddress.city,
      postalCode: currentAddress.postalCode,
      country: currentCountry.label,
      countryCode: currentCountry.value,
      region: currentRegion.label,
      regionCode: currentRegion.value,
    }));

    if (formManagerContext?.setFields) {
      formManagerContext.setFields(
        `${prefix}addressLine1`,
        currentAddress.addressLine1,
        true
      );
      formManagerContext.setFields(
        `${prefix}addressLine2`,
        currentAddress.addressLine2,
        true
      );
      formManagerContext.setFields(`${prefix}city`, currentAddress.city, true);

      formManagerContext.setFields(
        `${prefix}postalCode`,
        currentAddress.postalCode,
        true
      );
      formManagerContext.setFields(
        `${prefix}countryCode`,
        currentCountry.value,
        true
      );
      formManagerContext.setFields(
        `${prefix}regionCode`,
        currentRegion.value,
        true
      );
    }

    setRegions();
    dispatch('change');
  };

  const handleSelect = async (
    event: CustomEvent<google.maps.GeocoderResult>
  ) => {
    const address = await extractAddress(event.detail);

    currentAddress = {
      addressLine1: address.addressLine1 || '',
      addressLine2: address.addressLine2 || '',
      city: address.city || '',
      postalCode: address.postalCode || '',
      countryCode: address.countryCode || '',
      regionCode: address.regionCode || '',
    };
    currentCountry = {value: address.countryCode, label: address.country};
    currentRegion = {value: address.regionCode, label: address.region};
    syncStore();
    showManualAddressInput = true;

    await tick();
    elm?.focus();
  };

  const handleCountrySelect = () => {
    currentRegion = {value: '', label: ''};
    syncStore();
  };

  const handleRegionSelect = () => {
    syncStore();
  };

  $: addressLine1FieldData = getField(prefix, 'addressLine1', $errorList);
  $: addressLine2Field = getFieldName(prefix, 'addressLine2');
  $: cityFieldData = getField(prefix, 'city', $errorList);
  $: countryCodeField = getFieldName(prefix, 'countryCode');
  $: regionCodeField = getFieldName(prefix, 'regionCode');
  $: postalCodeFieldData = getField(prefix, 'postalCode', $errorList);
  $: disableRegionField = !$store.countryCode || disableFields;

  $: if ($store.addressLine1 && !showManualAddressInput) {
    setCurrentAddress();
    showManualAddressInput = true;
  }

  $: gapClass = getGapClass();

  const onChange = () => {
    syncStore();
  };

  $: showMobileStyles = isMobile();
</script>

<div>
  <div class="flex flex-col {gapClass}">
    <div>
      <FormControl forName={addressLine1FieldData.name}>
        <AddressInput
          {...showMobileStyles ? {label: 'Address'} : {placeholder: 'Address'}}
          type="text"
          on:select={handleSelect}
          id={addressLine1FieldData.name}
          name={addressLine1FieldData.name}
          disabled={disableFields}
          bind:value={currentAddress.addressLine1}
          invalid={addressLine1FieldData.error}
          autocomplete="address-line1"
          on:input={onChange}
        />
      </FormControl>
    </div>
    <div
      data-testid="address-input-fields"
      class:hidden={!showManualAddressInput}
      class="flex flex-col {gapClass}"
    >
      <FormControl forName={addressLine2Field}>
        <TextInput
          id={addressLine2Field}
          {...showMobileStyles
            ? {label: 'Unit/Apartment/Suite'}
            : {placeholder: 'Unit/Apartment/Suite'}}
          disabled={disableFields}
          name={addressLine2Field}
          bind:value={currentAddress.addressLine2}
          type="text"
          bind:ref={elm}
          autocomplete="address-line2"
          on:input={onChange}
        />
      </FormControl>

      <FormControl forName={cityFieldData.name}>
        <TextInput
          id={cityFieldData.name}
          name={cityFieldData.name}
          bind:value={currentAddress.city}
          {...showMobileStyles ? {label: 'City'} : {placeholder: 'City'}}
          type="text"
          invalid={cityFieldData.error}
          autocomplete="address-level2"
          disabled={disableFields}
          on:input={onChange}
        />
      </FormControl>

      <FormControl forName={postalCodeFieldData.name}>
        <TextInput
          id={postalCodeFieldData.name}
          name={postalCodeFieldData.name}
          bind:value={currentAddress.postalCode}
          {...showMobileStyles
            ? {label: 'ZIP/Postal code'}
            : {placeholder: 'ZIP/Postal code'}}
          invalid={postalCodeFieldData.error}
          autocomplete="postal-code"
          disabled={disableFields}
          on:input={onChange}
        />
      </FormControl>

      <FormControl forName={countryCodeField}>
        <SelectInput
          id={countryCodeField}
          name={countryCodeField}
          {...showMobileStyles
            ? {placeholder: 'Select country'}
            : {placeholder: 'Country'}}
          {...showMobileStyles ? {labelText: 'Country'} : {labelText: ''}}
          labelTestId="country-label"
          bind:value={currentCountry}
          on:select={handleCountrySelect}
          overflowPadding={{top: 150, bottom: 150}}
          options={countries.map(country => ({
            value: country.code,
            label: country.country,
          }))}
          disabled={disableFields}
        />
      </FormControl>

      <FormControl forName={regionCodeField}>
        <SelectInput
          id={regionCodeField}
          name={regionCodeField}
          bind:value={currentRegion}
          {...showMobileStyles
            ? {placeholder: 'Select state/province'}
            : {placeholder: 'State/Province'}}
          {...showMobileStyles
            ? {labelText: 'State/Province'}
            : {labelText: ''}}
          labelTestId="region-label"
          options={regions.map(region => ({
            value: region.code,
            label: region.region,
          }))}
          on:select={handleRegionSelect}
          overflowPadding={{top: 150, bottom: 150}}
          disabled={disableRegionField}
        />
      </FormControl>
    </div>
  </div>
  <div class="text-left" hidden={showManualAddressInput}>
    <Button
      style="text"
      size="xs"
      label="Enter address manually"
      type="button"
      data-testid="address-input-manual-button"
      on:click={() => (showManualAddressInput = true)}
      disabled={disableFields}
      class="bg-transparent px-0"
    />
  </div>
</div>
