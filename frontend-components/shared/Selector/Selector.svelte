<script lang="ts">
  import ChevronDoubleRightIcon from '../../Common/icons/ChevronDoubleRightIcon.svelte';
  import ChevronRightIcon from '../../Common/icons/ChevronRightIcon.svelte';
  import ChevronLeftIcon from '../../Common/icons/ChevronLeftIcon.svelte';
  import ChevronDoubleLeftIcon from '../../Common/icons/ChevronDoubleLeftIcon.svelte';
  import {SelectorContainerType} from 'Types/shared/Selector';
  import SelectorContainer from './SelectorContainer.svelte';
  import {checkCategorySelection} from './shared';
  import type {
    SelectorContainerItem,
    SelectorProps,
  } from 'Types/shared/Selector';
  import {newStyleStore} from 'Store/newStyleStore';

  export let containers: SelectorProps = {
    left: {
      emptyText: 'The left container is empty.',
      isLoading: false,
      items: [],
      label: 'Left container',
      placeholder: 'Filter left container',
      onFilter: () => ({}),
      onUpdate: () => ({}),
    },
    right: {
      emptyText: 'The right container is empty.',
      isLoading: false,
      items: [],
      label: 'Right container',
      placeholder: 'Filter right container',
      onFilter: () => ({}),
      onUpdate: () => ({}),
    },
  };
  export let enableFilter = false;

  const deselect = (items: SelectorContainerItem[]) => {
    return items.map(item => ({...item, selected: false}));
  };

  const clearContainer = (type: SelectorContainerType) => {
    const {left, right} = containers;

    switch (type) {
      case SelectorContainerType.LEFT:
        containers = {
          ...containers,
          left: {...left, items: deselect(left.items)},
        };

        break;

      case SelectorContainerType.RIGHT:
        containers = {
          ...containers,
          right: {...right, items: deselect(right.items)},
        };

        break;
    }
  };

  const getContainerItems = (container: SelectorContainerType) => {
    switch (container) {
      case SelectorContainerType.LEFT:
        return containers.left.items;

      case SelectorContainerType.RIGHT:
        return containers.right.items;
    }
  };

  const updateContainer = (
    items: SelectorContainerItem[],
    container: SelectorContainerType
  ) => {
    const {left, right} = containers;

    switch (container) {
      case SelectorContainerType.LEFT:
        containers = {...containers, left: {...left, items}};

        break;
      case SelectorContainerType.RIGHT:
        containers = {...containers, right: {...right, items}};

        break;
    }
  };

  const toggleCategorySelection = (
    category: string,
    container: SelectorContainerType
  ) => {
    let items = getContainerItems(container);

    if (checkCategorySelection(category, items)) {
      items = items.map(item => {
        return {
          ...item,
          selected: item.category === category ? false : item.selected,
        };
      });
    } else {
      items = items.map(item => {
        return {
          ...item,
          selected: item.category === category ? true : item.selected,
        };
      });
    }

    updateContainer(items, container);
  };

  const toggleItemSelection = (
    item: SelectorContainerItem,
    container: SelectorContainerType
  ) => {
    const items = getContainerItems(container).map(({id, ...otherAttrs}) => {
      const selected =
        id === item.id ? !otherAttrs.selected : otherAttrs.selected;

      return {...otherAttrs, id, selected};
    });

    updateContainer(items, container);
  };
</script>

<div
  class="outer-container"
  class:new-style={$newStyleStore}
  data-testid="selector"
>
  <div class="selector" class:new-style={$newStyleStore}>
    <SelectorContainer
      {enableFilter}
      emptyText={containers.left.emptyText}
      isLoading={containers.left.isLoading}
      items={containers.left.items}
      label={containers.left.label}
      placeholder={containers.left.placeholder}
      type={SelectorContainerType.LEFT}
      on:clear={() => clearContainer(SelectorContainerType.RIGHT)}
      on:filter={({detail: query}) => containers.left.onFilter?.(query)}
      on:categoryClick={({detail: category}) =>
        toggleCategorySelection(category, SelectorContainerType.LEFT)}
      on:itemClick={({detail: item}) =>
        toggleItemSelection(item, SelectorContainerType.LEFT)}
    />
    <div
      class="buttons-container"
      class:new-style={$newStyleStore}
      style={`margin-top: ${
        enableFilter ? '4.46875' : $newStyleStore ? '2.5' : '1.59375'
      }rem;`}
    >
      <button
        class="button"
        class:new-style={$newStyleStore}
        data-testid="move-all-to-right-btn"
        on:click={() => {
          const {left, right} = containers;

          left.onUpdate([]);
          right.onUpdate(deselect([...left.items, ...right.items]));
        }}
      >
        <ChevronDoubleRightIcon />
      </button>
      <button
        class="button"
        class:new-style={$newStyleStore}
        data-testid="move-selected-to-right-btn"
        on:click={() => {
          const {left, right} = containers;

          right.onUpdate(
            deselect([
              ...left.items.filter(item => item.selected),
              ...right.items,
            ])
          );
        }}
      >
        <ChevronRightIcon />
      </button>
      <button
        class="button"
        class:new-style={$newStyleStore}
        data-testid="move-selected-to-left-btn"
        on:click={() => {
          const {left, right} = containers;

          left.onUpdate(
            deselect([
              ...left.items,
              ...right.items.filter(item => item.selected),
            ])
          );
        }}
      >
        <ChevronLeftIcon />
      </button>
      <button
        class="button"
        class:new-style={$newStyleStore}
        data-testid="move-all-to-left-btn"
        on:click={() => {
          const {left, right} = containers;

          left.onUpdate(deselect([...left.items, ...right.items]));
          right.onUpdate([]);
        }}
      >
        <ChevronDoubleLeftIcon />
      </button>
    </div>
    <SelectorContainer
      {enableFilter}
      emptyText={containers.right.emptyText}
      isLoading={containers.right.isLoading}
      items={containers.right.items}
      label={containers.right.label}
      placeholder={containers.right.placeholder}
      type={SelectorContainerType.RIGHT}
      on:clear={() => clearContainer(SelectorContainerType.LEFT)}
      on:filter={({detail: query}) => containers.right.onFilter?.(query)}
      on:categoryClick={({detail: category}) =>
        toggleCategorySelection(category, SelectorContainerType.RIGHT)}
      on:itemClick={({detail: item}) =>
        toggleItemSelection(item, SelectorContainerType.RIGHT)}
    />
  </div>
</div>

<style lang="postcss">
  .outer-container {
    &.new-style {
      height: 100%;
      overflow: hidden;
    }
  }

  .selector {
    display: grid;
    gap: 1rem;
    grid-template-columns: 1fr 2.5rem 1fr;

    &.new-style {
      gap: 0.5rem;
      grid-template-columns: 1fr 2.25rem 1fr;
      height: 100%;
    }
  }

  .buttons-container {
    display: flex;
    flex-direction: column;

    & > * + * {
      margin-top: 1rem !important;
    }

    &.new-style {
      & > * + * {
        margin-top: 0.5rem !important;
      }
    }
  }

  .button {
    align-items: center;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    border-radius: 4px;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    color: #344054;
    display: flex;
    justify-content: center;
    padding: 0.5rem;
    width: 2.5rem;
    height: 2.5rem;

    &:focus {
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
      outline: 0;
    }

    & > :global(svg) {
      width: 1.25rem;
      height: 1.25rem;
    }

    &.new-style {
      border-radius: 9999px;
      box-shadow: none;
      width: 2.25rem;
      height: 2.25rem;
    }
  }
</style>
