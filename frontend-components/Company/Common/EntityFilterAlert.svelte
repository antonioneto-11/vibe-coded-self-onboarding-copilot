<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';
  import {capitalizeFirstLetter} from 'Utility/validations/utils';

  export let entitiesCount: number = 0;
  export let selectedEntities: number[] = [];
  export let entityName: string = 'contact';

  const dispatch = createEventDispatcher();

  const onHandleReset = (): void => {
    dispatch('reset');
  };

  const onHandleSelectAll = (): void => {
    dispatch('selectAll');
  };
</script>

{#if selectedEntities.length > 0}
  <div class="alert-container" data-testid="entity-filter-alert">
    <p class="text">
      <span data-testid="filtered-entities-count">
        {selectedEntities.length}
      </span>
      {selectedEntities.length > 1
        ? `${entityName}s were`
        : `${entityName} was`}
      selected.
      {#if entitiesCount !== selectedEntities.length}
        <button
          on:click={onHandleSelectAll}
          class="select-all-button"
          data-testid="select-all-button"
          >Select all {capitalizeFirstLetter(entityName)}s that match filter(s)</button
        >
      {/if}
    </p>
    <button
      on:click={onHandleReset}
      class="clear-button"
      data-testid="clear-button"
    >
      <CloseIcon />
      Clear selection
    </button>
  </div>
{/if}

<style lang="postcss">
  .alert-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    border: 0.065rem solid #d0d5dd;
    border-radius: 0.25ren;
    margin-bottom: 1rem;
  }

  .text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    margin-bottom: 0;

    & span {
      font-weight: 600;
      color: #101828;
    }
  }

  .clear-button {
    background-color: #fef3f2;
    border: none;
    color: #b42318;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.25rem;
    text-align: center;
    border-radius: 0.25rem;
    display: flex;
    align-items: center;
    transition:
      color 0.15s ease-in-out,
      background-color 0.15s ease-in-out,
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;

    &:focus {
      outline: none;
      box-shadow: 0 0 0 0.2rem rgba(238, 143, 135, 0.25);
    }

    & :global(svg) {
      margin-right: 0.435rem;
      margin-bottom: 0.125rem;
      height: 0.5rem;
      width: 0.5rem;
    }

    & :global(path) {
      stroke: #f04438;
    }
  }

  .select-all-button {
    background-color: transparent;
    border: none;
    color: #257a73;
    font-weight: 600;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
</style>
