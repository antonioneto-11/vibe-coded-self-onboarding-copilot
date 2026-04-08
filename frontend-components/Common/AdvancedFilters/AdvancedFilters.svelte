<script lang="ts">
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';
  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';
  import Form from 'Components/Common/Form/Form.svelte';
  import {advancedFiltersStore} from 'Store/common/AdvancedFiltersStore';
  import FilterRow from 'Components/Common/AdvancedFilters/FilterRow.svelte';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import {createEventDispatcher} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import ButtonSpinner from 'Components/Common/Form/ButtonSpinner.svelte';

  export let isFiltersOpen: boolean = false;
  export let loading: boolean = false;
  export let contactTableFilters: boolean = false;

  let validFilters: boolean = false;

  const dispatch = createEventDispatcher();

  const onHandleClose = (): void => {
    isFiltersOpen = false;
  };

  const onDispatchClearFilters = () => {
    dispatch('dispatchClearFilters');
  };

  const onHandleAddFilter = (): void => {
    const filtersLength = $advancedFiltersStore.length - 1;
    advancedFiltersStore.addFilter({
      id: $advancedFiltersStore[filtersLength]?.id + 1 || 0,
      name: '',
      condition: '',
      value: '',
    });
  };

  const onHandleClearFilters = (): void => {
    advancedFiltersStore.clearFilters();
    onDispatchClearFilters();
  };

  const onHandleSubmit = async (): Promise<void> => {
    if (validFilters) {
      dispatch('submitFilters');
    }
  };

  const checkValidFilters = (): boolean => {
    if ($advancedFiltersStore.length === 0) return true;

    return $advancedFiltersStore.every(filter => {
      if (filter.condition === 'between') {
        return !!(filter.value && filter.rangeValue);
      }
      return !!filter.value;
    });
  };

  $: validFilters = $advancedFiltersStore && checkValidFilters();
</script>

{#if isFiltersOpen}
  <div
    class="{$newStyleStore ? 'mb-4' : ''} advanced-filters"
    data-testid="advanced-filters"
    transition:slide={{duration: 250, easing: sineInOut}}
  >
    <div class="header">
      <h2 class="header-title" data-testid="header-title">Advanced filters</h2>
      <button
        on:click={onHandleClose}
        type="button"
        class="btn btn-outline close-button"
        data-testid="close-button"
      >
        <CloseIcon />
      </button>
    </div>
    <div class="form-container">
      <Form on:submit={onHandleSubmit}>
        <div class="filter-fields">
          {#each $advancedFiltersStore as filter (filter.id)}
            <FilterRow options={$columnsArrangementStore} bind:filter />
          {:else}
            <span class="notice" data-testid="no-filters-notice">
              No filters added yet.
            </span>
          {/each}
        </div>
        {#if contactTableFilters && !validFilters}
          <div class="filters-error-notice">
            There are filters that must be set
          </div>
        {/if}
        <div class="filter-buttons">
          <div class="actions" data-testid="actions">
            <button
              type="button"
              on:click={onHandleAddFilter}
              class="btn btn-outline filter-button"
            >
              Add filter
            </button>
            <button
              type="button"
              on:click={onHandleClearFilters}
              class="btn btn-outline filter-button filter-button--danger"
            >
              Clear filters
            </button>
          </div>
          <button
            type="submit"
            class="btn filter-button filter-button--filled"
            data-testid="apply-button"
            disabled={$advancedFiltersStore.length === 0 ||
              loading ||
              !validFilters}
          >
            {#if loading}
              <ButtonSpinner />
            {:else}
              Apply
            {/if}
          </button>
        </div>
      </Form>
    </div>
  </div>
{/if}

<style lang="postcss">
  .advanced-filters {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    background: #ffffff;
    margin-top: 1rem;
    box-shadow:
      0 4px 8px -2px rgba(16, 24, 40, 0.1),
      0px 2px 4px -2px rgba(16, 24, 40, 0.06);
    border-radius: 4px;
  }

  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    border-bottom: 1px solid #eaecf0;
    width: 100%;
  }

  .header-title {
    font-weight: 500;
    font-size: 18px;
    line-height: 28px;
    color: #101828;
    margin-bottom: 0;
  }

  .close-button {
    & :global(svg) {
      height: 10px;
      width: 10px;
    }

    & :global(path) {
      stroke: #667085;
    }
  }

  .form-container {
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    width: 100%;
  }

  .filter-fields {
    margin-bottom: 1.5rem;
    width: 100%;
  }

  .filter-buttons {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .filter-button {
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 4px;
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
    padding: 0.5rem 14px;
    color: #344054;

    &:focus {
      box-shadow: none;
    }
  }

  .filter-button--danger {
    border: 1px solid #fda29b;
    color: #b42318;

    &:active {
      box-shadow: 0 0 0 0.2rem rgba(255, 112, 112, 0.25) !important;
    }
  }

  .filter-button--filled {
    background: #2e9990;
    border: 1px solid #2e9990;
    color: #ffffff;

    &:active {
      box-shadow: 0 0 0 0.2rem rgba(35, 215, 137, 0.25) !important;
    }
  }

  .notice {
    display: flex;
    justify-content: center;
    font-size: 14px;
    line-height: 20px;
    color: #344054;
    margin-bottom: 1rem;
  }

  .filters-error-notice {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    color: #cc5c33;
    font-size: 80%;
    font-weight: 500;
    margin: 0.5rem 0 1rem 0;
    width: 100%;
  }
</style>
