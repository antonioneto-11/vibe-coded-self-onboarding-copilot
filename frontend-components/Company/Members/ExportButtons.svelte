<script lang="ts">
  import TwoLevelDropdown from 'Components/Common/Dropdowns/TwoLevelDropdown.svelte';
  import {
    getShareholdersStore,
    membersFilterStore,
  } from 'Store/engage/issuer/ShareholdersStore';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import type {SubMenu} from 'Types/common/Dropdown/twoLevelDropdown';
  import {alerts} from 'Store/globalStore';

  const handlerExport = async (event: CustomEvent): Promise<void> => {
    try {
      await getShareholdersStore.handlerExport(
        event.detail.type,
        event.detail.filtered,
        columnsArrangementStore.getColumnLabels(),
        columnsArrangementStore.getColumnKeys()
      );
    } catch (error) {
      alerts.add('danger', 'An error ocurred while generating the export.');
    }
  };

  const mainButtonLabel: string = 'Export';
  let subMenu: SubMenu[] = [];

  $: {
    subMenu = [{name: 'Full table', items: ['csv', 'xls'], filtered: false}];
    if ($membersFilterStore.length > 0) {
      subMenu = [
        ...subMenu,
        {
          name: 'Filtered table',
          items: ['csv', 'xls'],
          filtered: true,
        },
      ];
    }
  }
</script>

<TwoLevelDropdown
  on:clickEvent={handlerExport}
  {mainButtonLabel}
  bind:subMenu
/>
