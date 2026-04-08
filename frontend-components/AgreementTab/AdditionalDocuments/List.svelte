<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {flip} from 'svelte/animate';
  import ThreeDotsDropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import type {Item} from 'Components/AgreementTab/ComponentLibrary/locals/shared';
  import {FLIP_DURATION_MS} from 'Components/AgreementTab/ComponentLibrary/locals/shared';

  const dispatchEvent = createEventDispatcher();

  export let items: Item[] = [];
</script>

<ol data-testid="additional-documents-list">
  {#each items as document (document.id)}
    <li
      class="document-container uploaded-file"
      animate:flip={{duration: FLIP_DURATION_MS}}
      data-testid={`additional-document-${document.name}`}
    >
      <div>
        <a
          class="document-name is-included"
          href={document.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {document.name}
          <span
            class="uploaded-file-badge"
            data-testid={`badge-${document.name}`}
          >
            Uploaded file
          </span>
        </a>
      </div>
      <ThreeDotsDropdown>
        <div slot="buttons-list" class="buttons-list">
          <button
            class="btn btn-link btn-sm"
            on:click={() =>
              dispatchEvent('remove', {
                item: document,
              })}
            data-testid="menu-remove"
          >
            Remove
          </button>
        </div>
      </ThreeDotsDropdown>
    </li>
  {/each}
</ol>

<style lang="scss">
  ol {
    list-style-type: none;
    margin: 1.5rem 0 0;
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

  .uploaded-file {
    background-color: #eaf5f4;
    color: #1c5c56;
  }

  .uploaded-file-badge {
    background-color: #f2f4f7;
    border-radius: 4px;
    color: #344054;
    flex-shrink: 0;
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.125rem 0.5rem;
  }
</style>
