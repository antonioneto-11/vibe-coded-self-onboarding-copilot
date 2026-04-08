<script lang="ts">
  import {prefixPhoneList} from 'Utility/commons/prefixPhoneList';
  import Select from 'Components/Common/Form/Select.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let name: string = '';
  export let value: string = '';
  export let disabled: boolean = false;
  export let placeholder: string = '';

  const noDuplicatesPrefixList = [
    ...new Set(prefixPhoneList.map(a => a.prefix)),
  ];
</script>

<div class:select-container={!$newStyleStore}>
  <Select
    searchable={true}
    inserted={true}
    {name}
    bind:value
    selectedLabel={value}
    items={noDuplicatesPrefixList}
    {disabled}
    {placeholder}
    on:focusout
    prefix
  />
</div>

<style lang="postcss">
  .select-container {
    display: flex;
    align-items: center;
    height: 100%;
    border-right: 1px solid #d0d5dd;
  }
</style>
