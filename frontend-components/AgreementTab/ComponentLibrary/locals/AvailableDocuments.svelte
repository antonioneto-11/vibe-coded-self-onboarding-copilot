<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {flip} from 'svelte/animate';
  import {dndzone} from 'svelte-dnd-action';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import ChevronDownIcon from './icons/ChevronDownIcon.svelte';
  import ChevronUpIcon from './icons/ChevronUpIcon.svelte';
  import DragIndicatorIcon from './icons/DragIndicatorIcon.svelte';
  import type {Item} from './shared';
  import {FLIP_DURATION_MS} from './shared';

  const dispatchEvent = createEventDispatcher();

  export let items: Item[] = [];

  let isExpanded = false;
</script>

<button
  class="available-documents-trigger"
  on:click={() => (isExpanded = !isExpanded)}
  data-testid="available-documents-trigger"
>
  <span>Component Library</span>
  {#if isExpanded}
    <ChevronUpIcon />
  {:else}
    <ChevronDownIcon />
  {/if}
</button>
{#if isExpanded}
  <ol
    use:dndzone={{
      items,
      dropFromOthersDisabled: true,
      flipDurationMs: FLIP_DURATION_MS,
    }}
    on:consider={event =>
      dispatchEvent('reorder', {
        items: event.detail.items,
        container: 'available',
        reorder: false,
      })}
    on:finalize={event =>
      dispatchEvent('reorder', {
        items: event.detail.items,
        container: 'available',
        reorder: true,
      })}
    data-testid="available-documents-list"
  >
    {#each items as document (document.id)}
      <li
        class="document-container"
        animate:flip={{duration: FLIP_DURATION_MS}}
      >
        <div>
          <DragIndicatorIcon />
          <span class="document-name">
            {document.name}
          </span>
        </div>
        <ThreeDotsDropdown>
          <div slot="buttons-list" class="buttons-list">
            <button
              class="btn btn-link btn-sm"
              on:click={() =>
                dispatchEvent('itemUpdate', {
                  item: document,
                  is_included: true,
                })}
              data-testid="menu-include"
            >
              Include
            </button>
          </div>
        </ThreeDotsDropdown>
      </li>
    {/each}
  </ol>
{/if}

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

  .available-documents-trigger {
    align-items: center;
    background: transparent;
    border: 0;
    color: #101828;
    display: flex;
    font-size: 1.125rem;
    font-weight: 500;
    height: 2.25rem;
    justify-content: space-between;
    line-height: 1.5555555;
    outline: 0;
    padding: 0;
    width: 100%;

    & + [data-testid='available-documents-list'] {
      margin-top: 0.25rem;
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
  }
</style>
