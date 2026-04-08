<script lang="ts">
  import {Menu} from 'Catalyst/components/Menu';
  import {Tooltip} from 'Catalyst/components/Tooltip';
  import {alertStore} from 'Store/LocalAlertStore';
  import {getTableContext} from 'Catalyst/components/Table/ContextComponents/utils/tableContext';
  import {createQuery, keepPreviousData} from '@tanstack/svelte-query';
  import {derived} from 'svelte/store';
  import {slide} from 'svelte/transition';
  import {
    fetchAvailableBulkActions,
    performBulkAction,
    type BulkAction,
  } from 'Utility/deals/investors/bulkActions';
  import {originURL} from 'Utility/fetchAuth';
  import BulkActionConfirmationModal from './BulkActionConfirmationModal.svelte';

  export let dealId: number;

  const tableContext = getTableContext();
  const {
    selectedIds,
    isSelectAllActive,
    excludedIds,
    filterValues,
    searchTerm,
    clearSelection,
    gridApi,
  } = tableContext;

  let menuOpen = false;
  let isPerforming = false;

  let selectedAction: BulkAction | null = null;
  let confirmModalOpen = false;

  $: hasSelection = $selectedIds.length > 0 || $isSelectAllActive;

  const availableActionsQuery = createQuery(
    derived(
      [
        selectedIds,
        isSelectAllActive,
        excludedIds,
        filterValues,
        searchTerm,
        gridApi,
      ],
      ([
        $selectedIds,
        $isSelectAllActive,
        $excludedIds,
        $filterValues,
        $searchTerm,
        $gridApi,
      ]) => {
        const hasSelectionValue = $selectedIds.length > 0 || $isSelectAllActive;
        const cacheKey = $isSelectAllActive
          ? [
              'bulkActions',
              dealId,
              'selectAll',
              JSON.stringify($filterValues),
              $searchTerm,
              ...$excludedIds,
            ]
          : ['bulkActions', dealId, ...$selectedIds];

        return {
          queryKey: cacheKey,
          queryFn: () =>
            $isSelectAllActive
              ? fetchAvailableBulkActions(
                  dealId,
                  undefined,
                  true,
                  $gridApi?.getAdvancedFilterModel() ?? null,
                  $excludedIds
                )
              : fetchAvailableBulkActions(dealId, $selectedIds),
          enabled: hasSelectionValue,
          placeholderData: keepPreviousData,
        };
      }
    )
  );

  $: availableActions = $availableActionsQuery.data ?? [];
  $: isLoading = $availableActionsQuery.isLoading;

  const PRIMARY_ACTION_KEYS = [
    'invite',
    'enable_countersignature',
    'accept',
    'fund',
    'reset_signature',
  ];

  $: enabledActions = availableActions.filter(action => action.enabled);

  $: enabledPrimaryActions = enabledActions.filter(action =>
    PRIMARY_ACTION_KEYS.includes(action.action)
  );
  $: enabledSecondaryActions = enabledActions.filter(
    action => !PRIMARY_ACTION_KEYS.includes(action.action)
  );

  $: barActions =
    enabledPrimaryActions.length > 0
      ? enabledPrimaryActions
      : enabledSecondaryActions;
  $: overflowActions =
    enabledPrimaryActions.length > 0 ? enabledSecondaryActions : [];

  const getActionIcon = (action: BulkAction): string | null => {
    if (action.action === 'blacklist') return 'block';
    if (action.action === 'remove_from_deal') return 'delete';
    return null;
  };

  const handleActionClick = (action: BulkAction) => {
    if (!action.enabled) return;
    selectedAction = action;
    confirmModalOpen = true;
    menuOpen = false;
  };

  const handleConfirm = async () => {
    if (!selectedAction || !hasSelection) return;

    isPerforming = true;
    try {
      const result = $isSelectAllActive
        ? await performBulkAction(
            dealId,
            selectedAction.action,
            undefined,
            true,
            $gridApi?.getAdvancedFilterModel() ?? null,
            $excludedIds
          )
        : await performBulkAction(dealId, selectedAction.action, $selectedIds);

      if (result.success) {
        if (result.redirectUrl) {
          const redirectUrl = result.redirectUrl.startsWith('http')
            ? result.redirectUrl
            : `${originURL}${result.redirectUrl}`;
          window.open(redirectUrl, '_blank');
        }
        alertStore.setAlert({
          type: 'success',
          message:
            result.message || `${selectedAction.label} action has been queued`,
        });
        tableContext.refreshServerSide([], true);
        clearSelection();
      } else {
        throw new Error(result.error || 'Action failed');
      }
    } catch (error) {
      alertStore.setError(error as Error);
    } finally {
      isPerforming = false;
      confirmModalOpen = false;
      selectedAction = null;
    }
  };

  const handleCloseModal = () => {
    confirmModalOpen = false;
    selectedAction = null;
  };
</script>

{#if hasSelection && !isLoading && enabledActions.length > 0}
  <div transition:slide|local={{axis: 'y', duration: 300}}>
    <div
      class="flex items-center border border-[--palettes-info-50] bg-[--palettes-info-25] rounded-lg h-[30px] divide-x divide-[--palettes-info-50] text-xs w-fit"
      data-testid="bulk-actions-bar"
    >
      {#each barActions as action}
        <button
          id="bulk-action-{action.action}"
          class="h-full px-4 text-xs font-medium text-[--palettes-brand-color-800] first:rounded-l-lg bg-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          disabled={isLoading || isPerforming}
          on:click={() => handleActionClick(action)}
          data-testid="bulk-action-{action.action}"
        >
          {action.label}
        </button>
        {#if action.helpText}
          <Tooltip
            triggeredBy="#bulk-action-{action.action}"
            class="z-[60] bg-[--palettes-slate-blue-25]"
            placement="bottom"
          >
            <span class="text-[--palettes-slate-blue-700]">{action.label}</span>
            <span class="text-[--palettes-slate-blue-500]">
              ∙ {action.helpText.replace(/applicable for /gi, '')}
            </span>
          </Tooltip>
        {/if}
      {/each}

      {#if overflowActions.length > 0}
        <div class="h-full relative">
          <button
            id="bulk-actions-overflow-trigger"
            class="h-full px-3 flex items-center justify-center text-[--palettes-brand-color-800] rounded-r-lg bg-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={isLoading || isPerforming}
            data-testid="bulk-actions-overflow-trigger"
          >
            <span class="material-symbols-rounded text-xl">more_vert</span>
          </button>
          <Menu bind:open={menuOpen} style="default">
            {#each overflowActions as action}
              <button
                id="bulk-action-{action.action}"
                class="w-full px-4 py-2 text-left hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed min-w-56 flex items-center gap-2"
                disabled={isLoading || isPerforming}
                on:click={() => handleActionClick(action)}
              >
                {#if getActionIcon(action)}
                  <span
                    class="material-symbols-rounded text-xl"
                    aria-hidden="true"
                  >
                    {getActionIcon(action)}
                  </span>
                {/if}
                <div class="text-sm font-medium text-gray-900">
                  {action.label}
                </div>
              </button>

              {#if action.helpText}
                <Tooltip
                  triggeredBy="#bulk-action-{action.action}"
                  class="z-[60] bg-[--palettes-slate-blue-25]"
                  placement="bottom"
                >
                  <span class="text-[--palettes-slate-blue-700]"
                    >{action.label}</span
                  >
                  <span class="text-[--palettes-slate-blue-500]">
                    ∙ {action.helpText.replace(/applicable for /gi, '')}
                  </span>
                </Tooltip>
              {/if}
            {/each}
          </Menu>
        </div>
      {/if}
    </div>
  </div>
{/if}

<BulkActionConfirmationModal
  bind:open={confirmModalOpen}
  title="Confirm action"
  confirmationText={selectedAction?.confirmationText ?? ''}
  confirmButtonLabel={selectedAction?.label ?? 'Confirm'}
  confirmButtonDisabled={isPerforming}
  cancelButtonDisabled={isPerforming}
  onConfirm={handleConfirm}
  onClose={handleCloseModal}
/>
