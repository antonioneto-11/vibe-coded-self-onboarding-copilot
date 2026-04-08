<!--
  @component RegionSelect.svelte
  @deprecated Use RegionSelect.svelte from application/app/frontend/components/Common/CountryRegionV2/RegionSelect.svelte
  @todo Remove this component in favour of design system component.
-->

<script lang="ts" context="module">
  export type RegionSelectChange = {
    regionCode: string;
    regionName: string;
  };
</script>

<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {getRegions} from 'Utility/CountryRegion';
  import type {Region} from 'Utility/CountryRegion';
  import Select from '../Form/Select.svelte';
  import FormSelect from 'Components/Common/FormManager/Select.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let name: string = '';
  export let label: string = '';
  export let countryCode: string = '';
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
  export let hasRegions: boolean = false;

  const dispatch = createEventDispatcher<{change: RegionSelectChange}>();

  let isLoading: boolean = false;
  let regions: Array<Region> = [{code: '', region: ''}];
  let prevCountryCode: string = '';

  $: if (countryCode) {
    if (countryCode !== prevCountryCode) setRegions();

    if (value && prevCountryCode && countryCode !== prevCountryCode)
      dispatchChange('', '');

    prevCountryCode = countryCode;
  }

  $: if (value) {
    selectedLabel = regions.find(region => region.code === value)?.region;
  } else {
    selectedLabel = '';
  }

  $: if (countryCode) {
    getRegions(countryCode).then(
      regionList => (regions = regionList ? regionList : [])
    );
  } else {
    hasRegions = false;
  }

  // Regions is not empty, it has at least one region with empty code and region
  $: hasRegions = regions.some(region => region.code || region.region);

  const dispatchChange = (regionCode: string, regionName: string): void => {
    dispatch('change', {regionCode, regionName});
  };

  const setRegions = async (): Promise<void> => {
    isLoading = true;
    regions = await getRegions(countryCode);
    isLoading = false;
  };

  const onChange = (event: CustomEvent): void => {
    dispatchChange(event?.detail?.value, event?.detail?.selectedLabel);
  };

  const SelectComponent = formManager ? FormSelect : Select;
</script>

<div class={$newStyleStore ? 'new-style' : 'form-group'}>
  <SelectComponent
    emitChange
    {isLoading}
    {searchable}
    {name}
    {label}
    labelClass={$$props.labelClass}
    bind:value
    {selectedLabel}
    {placeholder}
    {prependIcon}
    {helpText}
    items={regions}
    on:change={onChange}
    labelField="region"
    valueField="code"
    {required}
    disabled={disabled ? disabled : isLoading}
    {newLayout}
    on:focusout
  />
</div>

<style lang="postcss">
  .new-style {
    margin-bottom: 1.5rem;
  }
</style>
