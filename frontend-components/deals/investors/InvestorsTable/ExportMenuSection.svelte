<script lang="ts">
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {MenuDivider} from 'Catalyst/components/MenuDivider';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import {Badge} from 'Catalyst/components/Badge';
  import {alertStore} from 'Store/LocalAlertStore';
  import {getTableContext} from 'Catalyst/components/Table/ContextComponents/utils/tableContext';
  import {
    createExport,
    EXPORTS,
    FILTERABLE_EXPORT_TYPES,
    type ExportOption,
    type ExportType,
  } from 'Utility/deals/investors/exports';
  import {setQuery} from 'Utility/query';
  import {fetchDeal} from 'Utility/deals/fetchDeal';
  import {getActionsDropdownContext} from './actionsDropdownContext';

  export let dealId: number;
  export let onOpenExportsModal: () => void = () => {};

  const {gridApi, hasActiveFilters} = getTableContext();
  const {closeMenu} = getActionsDropdownContext();

  let isExporting = false;

  $: dealQuery = setQuery(['deal', dealId], () => fetchDeal(dealId));

  $: showDisbursementExport =
    $dealQuery.data?.with_contingent_offering ?? false;

  $: visibleExports = showDisbursementExport
    ? EXPORTS
    : EXPORTS.filter(e => e.dataRequested !== 'disbursement_report');

  const isFilterableExport = (dataRequested: ExportType): boolean => {
    return FILTERABLE_EXPORT_TYPES.includes(dataRequested);
  };

  const handleExport = async (option: ExportOption) => {
    if (isExporting) return;

    isExporting = true;
    closeMenu();

    try {
      const advancedFilterModel = $gridApi?.getAdvancedFilterModel() ?? null;

      await createExport(
        dealId,
        option.dataRequested,
        option.title,
        advancedFilterModel
      );
      isExporting = false;
      onOpenExportsModal();
    } catch (error) {
      alertStore.setError(error);
      isExporting = false;
    }
  };

  const handleViewExports = () => {
    closeMenu();
    onOpenExportsModal();
  };
</script>

<MenuItemDefault label="Export new" trailingIcon="chevron_right" />
<Menu style="default" placement="right-start">
  {#each visibleExports as option}
    <MenuItemDefault
      label={option.label}
      trailingIcon={$hasActiveFilters &&
      isFilterableExport(option.dataRequested)
        ? 'filter_list'
        : ''}
      on:click={() => handleExport(option)}
      class="w-full whitespace-nowrap"
    >
      <svelte:fragment slot="trailing">
        <Badge label={option.badgeLabel} semantic="info" size="xs" />
      </svelte:fragment>
    </MenuItemDefault>
    {#if $hasActiveFilters && isFilterableExport(option.dataRequested)}
      <Tooltip label="Export will include current filters" placement="right" />
    {/if}
  {/each}
</Menu>
<MenuDivider />
<MenuItemDefault label="View previous exports" on:click={handleViewExports} />
