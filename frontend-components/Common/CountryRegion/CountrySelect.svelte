<!--
  @component CountrySelect.svelte
  @deprecated Use CountrySelect.svelte from application/app/frontend/components/Common/CountryRegionV2/CountrySelect.svelte
  @todo Remove this component in favour of design system component.
-->

<script lang="ts" context="module">
  export type CountrySelectChange = {
    countryCode: string;
    hasRegions: boolean;
    countryName: string;
  };
</script>

<script lang="ts">
  import {onMount, createEventDispatcher} from 'svelte';
  import {getCountries} from 'Utility/CountryRegion';
  import type {Country} from 'Utility/CountryRegion';
  import Select from '../Form/Select.svelte';
  import FormSelect from 'Components/Common/FormManager/Select.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let name: string = '';
  export let label: string = '';
  export let value: string = '';
  export let selectedLabel: string = '';
  export let placeholder: string = '';
  export let prependIcon: string = '';
  export let helpText: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let searchable: boolean = true;
  export let newLayout: boolean = false;
  export let formManager: boolean = false;

  const dispatch = createEventDispatcher<{change: CountrySelectChange}>();

  let countries: Array<Country> = [{code: '', country: '', hasRegions: false}];

  $: (async () => {
    countries = await getCountries();
    // Re-set the label after countries are loaded to ensure correct display
    if (value) {
      setLabel(value);
    }
  })();

  $: if (value && countries.length > 1) {
    setLabel(value);
  }

  const setLabel = (labelValue: string): void => {
    selectedLabel =
      countries.find(country => country.code === value)?.country || labelValue;
  };

  const onChange = (event: CustomEvent): void => {
    dispatchChange(event?.detail?.value, event?.detail?.selectedLabel);
  };

  const dispatchChange = (countryCode: string, countryName: string): void => {
    const hasRegions = countries.find(
      country => country.code === countryCode
    )?.hasRegions;

    dispatch('change', {countryCode, hasRegions, countryName});
  };

  const SelectComponent = formManager ? FormSelect : Select;

  onMount(() => {
    // dispatched to synchronize region availability with parent
    if (value) {
      setLabel(value);
      dispatchChange(value, selectedLabel);
    }
  });
</script>

<div class={$newStyleStore ? 'new-style' : 'form-group'}>
  <SelectComponent
    emitChange
    {searchable}
    {name}
    {label}
    labelClass={$$props.labelClass}
    bind:value
    {selectedLabel}
    {placeholder}
    {prependIcon}
    {helpText}
    items={countries}
    labelField="country"
    valueField="code"
    on:change={onChange}
    {required}
    {disabled}
    {newLayout}
    on:focusout
  />
</div>

<style lang="postcss">
  .new-style {
    margin-bottom: 1.5rem;
  }
</style>
