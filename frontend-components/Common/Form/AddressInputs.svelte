<!--
  @component AddressInputs.svelte
  @deprecated Use AddressAutoComplete.svelte from application/app/frontend/components/Common/Form/AddressAutoComplete.svelte
-->
<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import type {Writable} from 'svelte/store';
  import type {FieldsSetter, Obj} from '@felte/common';

  import {getRegions} from 'Utility/CountryRegion';
  import {PO_BOX_ADDRESS} from 'Utility/ibex/checkouts/toolTips';
  import Input from 'Components/Common/Form/Input.svelte';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import RegionSelect from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import FormInput from 'Components/Common/FormManager/Input.svelte';
  import ConditionalWrapper from 'Components/Common/ConditionalWrapper.svelte';

  import type {RegionSelectChange} from 'Components/Common/CountryRegion/RegionSelect.svelte';
  import type {CountrySelectChange} from 'Components/Common/CountryRegion/CountrySelect.svelte';
  import type {Region} from 'Utility/CountryRegion';

  import {getElementById} from 'Utility/document';

  // [DMD-5969]
  // Changing this to any to allow any type of writable
  // We can update this to use stores directly instead of using it as a prop
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let store: Writable<any>;
  export let newLayout: boolean = false;
  export let disableFields: boolean = false;
  export let id: string = '';
  export let formManager: boolean = false;
  export let supportAutofill: boolean = false;
  export let displayPoBoxTooltip: boolean = true;
  export let wrapperClass = '';

  export let addressLine1Wrapper = null;
  export let addressLine2Wrapper = null;
  export let cityWrapper = null;
  export let postalCodeWrapper = null;
  export let countryWrapper = null;
  export let regionWrapper = null;

  export let addressLine1Placeholder: string = 'Address line 1 *';
  export let addressLine2Placeholder: string = 'Address line 2';
  export let cityPlaceholder: string = 'City *';
  export let postalCodePlaceholder: string = 'ZIP/Postal Code *';
  export let countryPlaceholder: string = 'Country *';
  export let regionPlaceholder: string = 'State/Province *';

  const formManagerContext = getContext<{
    setFields: FieldsSetter<Obj, string>;
  }>('formManager');

  const google = window.google;
  let hasRegions: boolean = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let autocomplete: any;
  let wrapperElement: HTMLElement;

  $: countryCode = $store.countryCode;
  $: if (supportAutofill && $store) {
    const address = {
      addressLine1: $store.addressLine1,
      city: $store.city,
      postalCode: $store.postalCode,
      countryCode: $store.countryCode,
      regionCode: $store.regionCode,
    };

    store.set({...$store, ...address});
    if (formManager && typeof formManagerContext?.setFields === 'function') {
      Object.keys(address).forEach(k => {
        formManagerContext.setFields(`${id}${k}`, address[k], true);
      });
    }
  }

  onMount(() => {
    initMap();
  });

  const onCountryChange = (event: CustomEvent<CountrySelectChange>): void => {
    $store.country = event?.detail?.countryName;
    $store.countryCode = event?.detail?.countryCode;
  };

  const onRegionChange = (event: CustomEvent<RegionSelectChange>): void => {
    const regionName = event?.detail?.regionName;
    const regionCode = event?.detail?.regionCode;

    if (regionName && regionCode) {
      $store.region = regionName;
      $store.regionCode = regionCode;
    }
  };

  // Uses Google Places API to allow address autocomplete and selection on a target input
  // Normally would call the Google script in this file but it is currently used globally through app/views/layouts/main.html.haml
  const initMap = (): void => {
    const input = <HTMLInputElement>(
      getElementById(formManager ? `${id}addressLine1` : `addressLine1${id}`)
    );
    const options = {fields: ['address_components'], types: ['address']};
    autocomplete = new google.maps.places.Autocomplete(input, options);
    autocomplete.addListener('place_changed', autofillAddress);

    // When we focus on the input programmatically (when we focus on the first empty field, for example),
    // Google Autocomplete doesn't catch the focus event and the suggestions don't show up.
    // This is a workaround to trigger the focus event manually.
    input.addEventListener('input', () => {
      google.maps.event.trigger(input, 'focus', {});
    });
  };

  const preventFormSubmission = (e: KeyboardEvent) => {
    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      e.preventDefault();
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const extractAddressFieldValue = (place: any, field: string): any => {
    return (
      place.address_components.find(
        (p: {[x: string]: string[]}) => p['types'][0] === field
      ) || {long_name: ''}
    );
  };

  const autofillAddress = async (): Promise<void> => {
    if (wrapperElement) wrapperElement.click(); // focus next input to keep collapsing element open

    // Get the place details from the Google API autocomplete object.
    const place = autocomplete.getPlace();

    // place.address_components provides address details in a list of separate objects
    // Full list here https://developers.google.com/maps/documentation/javascript/geocoding#GeocodingAddressTypes
    const streetNumber: string = extractAddressFieldValue(
      place,
      'street_number'
    )?.long_name;
    const route: string = extractAddressFieldValue(place, 'route')?.long_name;
    const locality: string = extractAddressFieldValue(
      place,
      'locality'
    )?.long_name;
    const postal_town: string = extractAddressFieldValue(
      place,
      'postal_town'
    )?.long_name;
    const administrative_area_level_2: string = extractAddressFieldValue(
      place,
      'administrative_area_level_2'
    )?.long_name;
    const city: string = locality || postal_town || administrative_area_level_2;
    const postalCode: string = extractAddressFieldValue(
      place,
      'postal_code'
    )?.long_name;

    const countryObject = extractAddressFieldValue(place, 'country');
    const countryCode: string = countryObject?.short_name;
    const country: string = countryObject?.long_name;

    const regionObject = extractAddressFieldValue(
      place,
      'administrative_area_level_1'
    );

    let regionCode: string = '';
    let region: string = '';
    const regionList: Region[] = await getRegions(countryCode);

    const foundByCode = regionList.find(
      item => item.code === regionObject?.short_name
    );

    const foundByRegion = !foundByCode
      ? regionList.find(item => item.region === regionObject?.short_name)
      : undefined;

    if (foundByCode) {
      regionCode = regionObject?.short_name || '';
      region = regionObject?.long_name || '';
    } else if (foundByRegion) {
      regionCode = foundByRegion.code || '';
      region = foundByRegion.region || '';
    }

    let addressLine1: string = '';
    if (streetNumber) {
      addressLine1 += streetNumber + ' ';
    }
    if (route) {
      addressLine1 += route;
    }

    const address = {
      addressLine1,
      city,
      postalCode,
      countryCode,
      regionCode,
      country,
      region,
    };

    store.set({...$store, ...address});
    if (formManager && typeof formManagerContext?.setFields === 'function') {
      Object.keys(address).forEach(k => {
        formManagerContext.setFields(`${id}${k}`, address[k], true);
      });
    }
  };

  const InputComponent = formManager ? FormInput : Input;
</script>

<div
  bind:this={wrapperElement}
  data-testid="address-inputs"
  class={wrapperClass}
>
  <ConditionalWrapper
    wrapper={addressLine1Wrapper}
    condition={!!addressLine1Wrapper}
  >
    <InputComponent
      type="text"
      name={formManager ? `${id}addressLine1` : `addressLine1${id}`}
      placeholder={addressLine1Placeholder}
      autocomplete="address-line1"
      on:keydown={preventFormSubmission}
      bind:value={$store.addressLine1}
      containerClass="form-group input-group"
      {newLayout}
      disabled={disableFields}
    >
      <div class="tooltip-wrapper" slot="tooltip">
        {#if displayPoBoxTooltip}
          <Tooltip
            id="addressLine1-tooltip-box"
            tooltipText={PO_BOX_ADDRESS}
            position="left"
          >
            <span class="ml-1">
              <HelpCircle />
            </span>
          </Tooltip>
        {/if}
      </div>
    </InputComponent>
  </ConditionalWrapper>

  <ConditionalWrapper
    wrapper={addressLine2Wrapper}
    condition={!!addressLine2Wrapper}
  >
    <InputComponent
      type="text"
      name={formManager ? `${id}addressLine2` : `addressLine2${id}`}
      placeholder={addressLine2Placeholder}
      autocomplete="address-line2"
      bind:value={$store.addressLine2}
      {newLayout}
      disabled={disableFields}
    />
  </ConditionalWrapper>

  <ConditionalWrapper wrapper={cityWrapper} condition={!!cityWrapper}>
    <InputComponent
      type="text"
      name={formManager ? `${id}city` : `city${id}`}
      placeholder={cityPlaceholder}
      autocomplete="address-level2"
      bind:value={$store.city}
      {newLayout}
      disabled={disableFields}
    />
  </ConditionalWrapper>

  <ConditionalWrapper
    wrapper={postalCodeWrapper}
    condition={!!postalCodeWrapper}
  >
    <InputComponent
      type="text"
      name={formManager ? `${id}postalCode` : `postalCode${id}`}
      placeholder={postalCodePlaceholder}
      autocomplete="postal-code"
      bind:value={$store.postalCode}
      {newLayout}
      disabled={disableFields}
    />
  </ConditionalWrapper>

  <ConditionalWrapper wrapper={countryWrapper} condition={!!countryWrapper}>
    <CountrySelect
      name={formManager ? `${id}countryCode` : `country${id}`}
      placeholder={countryPlaceholder}
      on:change={onCountryChange}
      bind:value={$store.countryCode}
      {newLayout}
      disabled={disableFields}
      {formManager}
    />

    <slot name="countryAlert" />
  </ConditionalWrapper>
  <ConditionalWrapper wrapper={regionWrapper} condition={!!regionWrapper}>
    <RegionSelect
      name={formManager ? `${id}regionCode` : `region${id}`}
      placeholder={regionPlaceholder}
      {countryCode}
      disabled={!hasRegions || disableFields}
      bind:value={$store.regionCode}
      bind:hasRegions
      on:change={onRegionChange}
      {newLayout}
      {formManager}
    />
  </ConditionalWrapper>
</div>

<style lang="postcss">
  .tooltip-wrapper {
    position: absolute;
    right: 0.5rem;
    top: 0.5rem;
  }
</style>
