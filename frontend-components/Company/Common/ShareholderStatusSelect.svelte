<script lang="ts">
  import {Label} from 'flowbite-svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import type {CompanyCommunicationStore} from 'Store/engage/issuer/CompanyCommunicationsStore';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';

  export let shareableStore: CompanyCommunicationStore = null;
  export let showLabel: boolean = false;
  export let labelText: string = '';
  export let placeholder: string = 'Search status';
  export let selectedStatus: string = '';

  let selectedLabel: string = null;

  const sharedWithShareholders = (): boolean => {
    return $shareableStore?.shareWith === 'shareholders';
  };

  $: if ($shareableStore?.shareWith) {
    selectedLabel = sharedWithShareholders()
      ? 'Investors'
      : capitalizeFirstLetter($shareableStore?.shareWith);
  } else {
    selectedLabel = null;
  }

  const onChangeSearchByStatus = (e: CustomEvent) => {
    let value = e.detail.value ? e.detail.value.toLowerCase() : null;

    if (value === 'investors') {
      value = 'shareholders';
    }
    shareableStore?.updateShareWith(value);
    selectedStatus = value;
  };
</script>

{#if showLabel}
  <Label
    for="multi-select"
    class="block mb-2"
    data-testId="add-by-status-label"
  >
    {labelText}
  </Label>
{/if}
<Select
  emitChange
  name="search-status"
  items={['Investors', 'Followers']}
  {placeholder}
  {selectedLabel}
  includeBlank
  on:change={e => onChangeSearchByStatus(e)}
/>
