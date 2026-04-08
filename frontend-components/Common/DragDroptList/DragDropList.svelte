<script lang="ts">
  import {flip} from 'svelte/animate';
  import HamburguerIcon from 'Components/Common/icons/HamburguerIcon.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Select from 'Components/Common/Form/Select.svelte';
  import Form from 'Components/Common/Form/Form.svelte';
  import {createEventDispatcher} from 'svelte';
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';

  export let list = [];
  export let COLUMNSOPTIONS = [];
  export let enableAddButton = false;
  export let mandatoryColumns = [];
  let hovering = -1;
  const dispatch = createEventDispatcher();

  const drop = (event: DragEvent, target: number) => {
    event.dataTransfer.dropEffect = 'move';
    const start = parseInt(event.dataTransfer.getData('text/plain'));
    const newTracklist = list;

    if (start < target) {
      newTracklist.splice(target + 1, 0, newTracklist[start]);
      newTracklist.splice(start, 1);
    } else {
      newTracklist.splice(target, 0, newTracklist[start]);
      newTracklist.splice(start + 1, 1);
    }
    list = newTracklist;
    hovering = -1;
  };

  const dragstart = (event: DragEvent, i: number) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.dropEffect = 'move';
    const start = i.toString();
    event.dataTransfer.setData('text/plain', start);
  };

  const addColumn = () => {
    dispatch('addColumn');
  };

  const removeColumn = (i: number) => {
    dispatch('removeColumn', i);
  };

  const changeColumn = (event: CustomEvent, index: number) => {
    dispatch('change', {
      key: event.detail.value,
      label: event.detail.selectedLabel,
      type: COLUMNSOPTIONS.find(row => row.key === event.detail.value)?.type,
      index,
    });
  };
</script>

<div class="list" data-testid="item-container">
  <Form>
    {#each list as n, index (n.id)}
      <div
        class="list-item"
        data-testid={`list-item-${n.label}`}
        animate:flip
        draggable={true}
        on:dragstart={event => dragstart(event, index)}
        on:drop|preventDefault={event => drop(event, index)}
        on:dragover={event => {
          event.preventDefault();
          hovering = index;
        }}
        on:dragenter={() => (hovering = index)}
        class:is-active={hovering === index}
        role="button"
        tabindex="0"
      >
        <div class="item" data-testid={`item-${n.id}`}>
          <div class="icon" data-testid="icon"><HamburguerIcon /></div>
          {#if COLUMNSOPTIONS.length > 0 && !mandatoryColumns.includes(n.label)}
            <div class="text">
              <Select
                emitChange
                items={COLUMNSOPTIONS}
                labelField="label"
                valueField="key"
                value={n.key}
                selectedLabel={n.label}
                on:change={event => changeColumn(event, index)}
                newLayout={true}
                placeholder="Select"
                data-testid={`select-${n.key}`}
              />
            </div>
            <button
              class="mx-2 remove-filter-button"
              on:click={() => removeColumn(n.id)}
              data-testid={`remove-${n.label}`}
            >
              <CloseIcon />
            </button>
          {:else}
            <div class="text">
              <Input
                name={n.label}
                type="text"
                bind:value={n.label}
                newLayout={true}
                disabled={true}
                data-testid={`input-${n.label}`}
              />
            </div>
          {/if}
        </div>
      </div>
    {/each}
  </Form>
</div>
{#if enableAddButton}
  <div>
    <button
      class="btn btn-link"
      data-testid="add-column"
      on:click={() => addColumn()}
    >
      <i class="fas fa-plus mx-2" />
      Add column
    </button>
  </div>
{/if}

<style>
  .item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem;
    cursor: move;
  }

  .icon {
    width: 1.5rem;
    height: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background-color: #f5f5f5;
    margin-right: 0.5rem;
    margin-bottom: 1rem;
  }

  .text {
    flex: 1;
    font-size: 1rem;
    font-weight: 500;
    color: #101828;
    margin-left: 1rem;
  }
  .list {
    margin: 2rem;
  }

  .list-item.is-active {
    background-color: var(--primary);
    color: #fff;
  }

  .remove-filter-button {
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border: 1px solid #fda29b;
    border-radius: 4px;
    color: #b42318;
    padding: 9px 15px;
    margin-bottom: 1rem;
    background-color: #fff;

    & :global(svg) {
      height: 10px;
      width: 10px;
    }

    & :global(path) {
      stroke: #b42318;
    }
  }
</style>
