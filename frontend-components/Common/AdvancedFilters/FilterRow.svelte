<script lang="ts">
  import Input from 'Components/Common/Form/Input.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';
  import type {Filter} from 'Store/common/AdvancedFiltersStore';
  import type {Columns} from 'Store/common/ColumnArrangementStore';
  import {columnsArrangementStore} from 'Store/common/ColumnArrangementStore';
  import {advancedFiltersStore} from 'Store/common/AdvancedFiltersStore';
  import {DateTime} from 'luxon';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import MultiSelect from 'Components/Common/FormManager/MultiSelect.svelte';
  import CountrySelect from 'Components/Common/CountryRegion/CountrySelect.svelte';

  export let filter: Filter;
  export let options: Columns[];

  let unique: object = {};
  let conditionLabel: string;

  const onHandleDeleteFilter = (filterId: number): void => {
    advancedFiltersStore.removeFilter(filterId);
  };

  const onFilterNameChange = (e: CustomEvent) => {
    filter.value = '';
    filter.label = e.detail.selectedLabel;
    unique = {};
  };

  const onDateFilterChange = (event: CustomEvent, value: string) => {
    const convertedDate = DateTime.fromJSDate(event.detail[0][0]).toISODate();
    filter[value] = convertedDate;
  };

  $: {
    conditionLabel = advancedFiltersStore.getLabelCondition(
      filter.condition,
      advancedFiltersStore.getType($columnsArrangementStore, filter.name)
    );
  }

  $: if (filter.condition !== 'between') {
    filter.rangeValue = '';
  }

  $: columnType = advancedFiltersStore.getType(
    $columnsArrangementStore,
    filter.name
  );
  $: columnAllowedValues = $columnsArrangementStore.find(
    column => column.key === filter.name
  )?.allowedValues;
</script>

<div class="filter" data-testid="{filter.name}-filter">
  <div class="form-left-container">
    <div class="form-field select-container">
      <Select
        emitChange
        name="filter.name"
        placeholder="Select a filter..."
        items={options}
        labelField="label"
        valueField="key"
        bind:value={filter.name}
        selectedLabel={filter.label}
        newLayout={true}
        on:change={e => onFilterNameChange(e)}
        isSelectRequired={true}
      />
    </div>

    {#key unique}
      <div class="form-field select-container">
        <Select
          name="filter.condition"
          placeholder="Select a condition..."
          items={advancedFiltersStore.getOptions(
            advancedFiltersStore.getType($columnsArrangementStore, filter.name)
          )}
          labelField="label"
          valueField="key"
          disabled={!filter.name}
          bind:value={filter.condition}
          newLayout={true}
          bind:selectedLabel={conditionLabel}
          isSelectRequired={true}
        />
      </div>

      {#if columnType === 'tag'}
        <MultiSelect
          selectName={filter.name}
          selectorItems={columnAllowedValues}
          bind:rawValue={filter.value}
        />
      {:else if columnType === 'date'}
        <div class="form-field input-container date-field">
          <DateTimePicker
            name="filter.value"
            value={filter.value}
            handleDateChange={event => onDateFilterChange(event, 'value')}
            bind:formattedValue={filter.value}
          />
          {#if filter.condition === 'between'}
            <span class="between-separator">And</span>
            <DateTimePicker
              name="filter.value"
              value={filter.rangeValue}
              handleDateChange={event =>
                onDateFilterChange(event, 'rangeValue')}
              bind:formattedValue={filter.rangeValue}
            />
          {/if}
        </div>
      {:else if columnType === 'country'}
        <div class="country-selector">
          <CountrySelect
            name={filter.name}
            placeholder="Country"
            bind:value={filter.value}
            newLayout
          />
        </div>
      {:else}
        <div class="form-field input-container">
          <Input
            name="filter.value"
            disabled={!filter.name}
            type={advancedFiltersStore.getType(
              $columnsArrangementStore,
              filter.name
            )}
            placeholder={filter.condition === 'between'
              ? 'Your first value to filter'
              : 'Your value to filter'}
            bind:value={filter.value}
            newLayout={true}
            required
          />
          {#if filter.condition === 'between'}
            <span class="between-separator">And</span>
            <Input
              name="filter.value"
              disabled={!filter.name}
              type={advancedFiltersStore.getType(
                $columnsArrangementStore,
                filter.name
              )}
              placeholder="Your second value to filter"
              bind:value={filter.rangeValue}
              newLayout={true}
              required
            />
          {/if}
        </div>
      {/if}
    {/key}
  </div>
  <div class="close-right-container">
    <button
      type="button"
      on:click={() => onHandleDeleteFilter(filter.id)}
      class="btn btn-outline remove-filter-button"
      data-testid="{filter.name}-delete"
    >
      <CloseIcon />
    </button>
  </div>
</div>

<style lang="postcss">
  .filter {
    display: flex;
    align-items: center;
  }

  .select-container {
    margin-right: 12px;
    width: 25%;

    & :global(.select-options) {
      min-width: unset !important;
    }
  }

  .input-container {
    display: flex;
    align-items: center;
    margin-right: 12px;
    width: 50%;
  }

  .date-field {
    height: fit-content;

    & :global(.input-container) {
      margin-top: 0;
      margin-bottom: 1rem;
    }

    & :global(input) {
      padding-top: 0.68rem;
      padding-bottom: 0.68rem;
    }
  }

  .remove-filter-button {
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border: 1px solid #fda29b;
    border-radius: 4px;
    color: #b42318;
    padding: 9px 15px;
    margin-bottom: 1rem;

    & :global(svg) {
      height: 10px;
      width: 10px;
    }

    & :global(path) {
      stroke: #b42318;
    }
  }

  .form-left-container {
    display: flex;
    width: 100%;
  }

  @media screen and (max-width: 1050px) {
    .filter {
      justify-content: space-between;
      margin-bottom: 1rem;
      border-bottom: #eaecf0 1px solid;
    }

    .form-left-container {
      flex-direction: column;
    }

    .close-right-container {
      width: 3rem;
      margin-left: 1rem;
    }

    .select-container {
      width: 100%;
    }

    .input-container {
      width: 100%;
    }
  }

  .between-separator {
    color: #101828;
    font-weight: 500;
    font-size: 14px;
    margin: 0 0.5rem 1rem 0.5rem;
  }

  .form-field {
    & :global(.form-group) {
      flex: 1;
    }
  }

  .country-selector {
    width: 100%;
    margin-right: 12px;

    & :global(.new-style) {
      margin-bottom: 0;
    }

    @media screen and (min-width: 1050px) {
      width: 50%;
    }
  }
</style>
