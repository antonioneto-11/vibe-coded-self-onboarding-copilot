<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {flip} from 'svelte/animate';
  import {dndzone} from 'svelte-dnd-action';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import DragIndicatorIcon from './icons/DragIndicatorIcon.svelte';
  import type {Item} from './shared';
  import {FLIP_DURATION_MS} from './shared';

  const dispatchEvent = createEventDispatcher();

  export let items: Item[] = [];

  const move = (index1: number, index2: number) => {
    const itemsClone = [...items];

    const temporaryItem = itemsClone[index1];
    itemsClone[index1] = itemsClone[index2];
    itemsClone[index2] = temporaryItem;

    return itemsClone;
  };

  const handleMove = (index: number, isUp: boolean) => {
    const updatedItems = move(index, isUp ? index - 1 : index + 1);

    dispatchEvent('reorder', {
      items: updatedItems,
      container: 'included',
      reorder: true,
    });
  };

  const handleMake = (index: number, isFirst: boolean) => {
    const itemsClone = [...items];
    const removedItem = itemsClone.splice(index, 1)[0];

    if (isFirst) itemsClone.unshift(removedItem);
    else itemsClone.push(removedItem);

    dispatchEvent('reorder', {
      items: itemsClone,
      container: 'included',
      reorder: true,
    });
  };
</script>

<ol
  use:dndzone={{
    items,
    dropFromOthersDisabled: true,
    flipDurationMs: FLIP_DURATION_MS,
  }}
  on:consider={event =>
    dispatchEvent('reorder', {
      items: event.detail.items,
      container: 'included',
      reorder: false,
    })}
  on:finalize={event =>
    dispatchEvent('reorder', {
      items: event.detail.items,
      container: 'included',
      reorder: true,
    })}
  data-testid="included-documents-list"
>
  {#each items as document, index (document.id)}
    {@const isFirst = index === 0}
    {@const isLast = index === items.length - 1}
    <li class="document-container" animate:flip={{duration: FLIP_DURATION_MS}}>
      <div>
        <DragIndicatorIcon />
        <span class="document-name is-included">
          {document.name}
        </span>
      </div>
      <ThreeDotsDropdown>
        <div slot="buttons-list" class="buttons-list">
          {#if !isFirst}
            <button
              class="btn btn-link btn-sm"
              on:click={() => handleMove(index, true)}
              data-testid="menu-move-up"
            >
              Move up
            </button>
          {/if}
          {#if !isLast}
            <button
              class="btn btn-link btn-sm"
              on:click={() => handleMove(index, false)}
              data-testid="menu-move-down"
            >
              Move down
            </button>
          {/if}
          {#if !isFirst}
            <button
              class="btn btn-link btn-sm"
              on:click={() => handleMake(index, true)}
              data-testid="menu-make-first"
            >
              Make first
            </button>
          {/if}
          {#if !isLast}
            <button
              class="btn btn-link btn-sm"
              on:click={() => handleMake(index, false)}
              data-testid="menu-make-last"
            >
              Make last
            </button>
          {/if}
          {#if document.is_terms_and_conditions}
            <button
              class="btn btn-link btn-sm"
              on:click={() => {
                dispatchEvent('remove', {
                  item: document,
                });
              }}
              data-testid="menu-remove"
            >
              Remove
            </button>
          {/if}
        </div>
      </ThreeDotsDropdown>
    </li>
  {/each}
</ol>

<style lang="scss">
  ol {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }

  .buttons-list {
    width: 9rem;

    & button {
      color: #262626;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.5rem;
      text-align: left;
      text-decoration: none;
      width: 100%;
    }
  }

  .document-container {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.13);
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0.5rem;

    & :global(svg) {
      cursor: pointer;
      flex-shrink: 0;
    }

    & > div {
      align-items: center;
      display: flex;
      gap: 0.5rem;
      width: calc(100% - 2rem);
    }
  }

  .document-name {
    color: #475467;
    font-size: 1rem;
    line-height: 1.5;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: calc(100% - 6rem);

    &.is-included {
      color: #29a39b;
    }
  }
</style>
