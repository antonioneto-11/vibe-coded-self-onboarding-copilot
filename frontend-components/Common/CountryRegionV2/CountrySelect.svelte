<script lang="ts">
  import {getCountries} from 'Utility/CountryRegion';
  import type {Country} from 'Utility/CountryRegion';
  import {onMount} from 'svelte';
  import {SelectInput} from 'Catalyst/components/SelectInput';

  export let labelText: string = '';
  export let placeholder: string = '';
  export let disabled: boolean = false;
  export let invalid: boolean = false;

  let countries: Array<Country> = [{code: '', country: '', hasRegions: false}];
  let formattedCountries: Array<{value: string; label: string}> = [];

  const applyPrioritizedCountries = (countries: Array<Country>) => {
    const priorityCountries = ['United States', 'Canada', 'United Kingdom'];
    const prioritizedCountries = [];
    const remainingCountries = [];

    priorityCountries.forEach(label => {
      const country = countries.find(c => c.country === label);
      if (country) {
        prioritizedCountries.push(country);
      }
    });

    countries.forEach(country => {
      if (!priorityCountries.includes(country.country)) {
        remainingCountries.push(country);
      }
    });

    return [...prioritizedCountries, ...remainingCountries];
  };

  onMount(async () => {
    countries = await getCountries();
    formattedCountries = applyPrioritizedCountries(countries).map(item => ({
      value: item.code,
      label: item.country,
    }));
  });
</script>

<SelectInput
  id="country-select"
  options={formattedCountries}
  {placeholder}
  {disabled}
  {labelText}
  {invalid}
  on:select
/>
