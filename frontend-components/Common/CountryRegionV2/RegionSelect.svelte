<script lang="ts">
  import {getRegions} from 'Utility/CountryRegion';
  import type {Region} from 'Utility/CountryRegion';
  import {SelectInput} from 'Catalyst/components/SelectInput';

  export let labelText: string = '';
  export let placeholder: string = '';
  export let disabled: boolean = false;
  export let invalid: boolean = false;
  export let countryCode: string = '';

  let regions: Array<Region> = [{code: '', region: ''}];
  let formattedRegions: Array<{value: string; label: string}>;

  const handleCountryChange = async (newCountry: string) => {
    if (!newCountry) return;

    regions = await getRegions(newCountry);
    formattedRegions = regions.map(item => ({
      value: item.region,
      label: item.region,
    }));
  };

  $: if (countryCode) handleCountryChange(countryCode);
</script>

<SelectInput
  id="region-select"
  options={formattedRegions}
  {placeholder}
  {disabled}
  {labelText}
  {invalid}
  on:select
/>
