<script lang="ts">
  import TwoLevelDropdown from 'Components/Common/Dropdowns/TwoLevelDropdown.svelte';
  import type {SubMenu} from 'Types/common/Dropdown/twoLevelDropdown';
  import type {Writable} from 'svelte/store';
  import {handlerExport} from 'Utility/exportTable/generator';

  export let exportFunction: Function;
  export let selectionStore: Writable<number[]>;

  const mainButtonLabel: string = 'Export';
  const fixedSection: SubMenu[] = [
    {name: 'Full table', items: ['csv', 'xls'], filtered: false},
  ];
  const customSection: SubMenu[] = [
    {name: 'Filtered table', items: ['csv', 'xls'], filtered: true},
  ];

  $: subMenu =
    $selectionStore.length > 0
      ? [...fixedSection, ...customSection]
      : fixedSection;
</script>

<TwoLevelDropdown
  on:clickEvent={e => handlerExport(e, exportFunction)}
  {mainButtonLabel}
  bind:subMenu
/>
