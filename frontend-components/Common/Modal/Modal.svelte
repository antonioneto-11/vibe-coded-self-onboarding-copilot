<script lang="ts">
  import {scale, fade} from 'svelte/transition';

  export let id: string = '';
  export let isOpen: boolean = false;
  export let close: Function;
  export let showBackdrop: boolean = true;
  export let centered: boolean = false;
  export let large: boolean = false;
  export let small: boolean = false;
  export let showHeader: boolean = true;
  export let showClose: boolean = true;
  export let newLayout: boolean = false;
  export let largeContent: boolean = false;
  export let xLContent: boolean = false;
  export let mediumContent: boolean = false;
  export let showDivider: boolean = true;
  export let scrollable: boolean = false;
  export let keepOnOutsideClick: boolean = false;
  export let hideAllDividers: boolean = false;
  export let reduceSpace: boolean = false;
  export let roundedBorders: boolean = false;

  const uniqueId: string = 'modal-' + Math.floor(Math.random() * 1000);

  const onDocumentClick = (event: Event): void => {
    if (
      !event
        .composedPath()
        .some(
          (path: Element) => path.classList && path.classList.contains(uniqueId)
        ) &&
      isOpen &&
      !keepOnOutsideClick
    ) {
      close();
    }
  };

  export const toggleNoScroll = (): void => {
    document.body.classList.toggle('noscroll');
  };

  export const scrollToTop = (): void => {
    document
      .querySelector(`#modal-${id} .modal-header`)
      .scrollIntoView({behavior: 'smooth'});
  };
</script>

{#if isOpen}
  <div
    id={`modal-${id}`}
    class={`modal ${$$props.class}`}
    class:new-layout={newLayout}
    tabindex="-1"
    role="dialog"
    on:click={onDocumentClick}
    data-testid="modal-wrapper"
  >
    <div
      class={`modal-dialog ${uniqueId}`}
      class:modal-dialog-centered={centered}
      class:modal-lg={large}
      class:modal-sm={small}
      class:new-layout={newLayout}
      class:large-content={largeContent}
      class:xl-content={xLContent}
      class:medium-content={mediumContent}
      role="document"
      transition:scale={{duration: 350}}
      data-testid="modal-dialog"
    >
      <div
        class="modal-content"
        class:new-layout={newLayout}
        class:rounded-borders={roundedBorders}
        data-testId="modal-content-wrapper"
      >
        {#if showHeader}
          <div
            class="modal-header"
            class:new-layout={newLayout}
            class:no-divider={!showDivider}
            class:reduce-space={reduceSpace}
            class:hide-all-dividers={hideAllDividers}
          >
            <slot name="title" />
            {#if showClose}
              <button
                type="button"
                class="close"
                on:click={() => close()}
                data-testid="close-button"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            {/if}
          </div>
        {/if}
        <div
          class="modal-body"
          data-testid="modal-body"
          class:new-layout={newLayout}
          class:scrollable
          class:reduce-space={reduceSpace}
          class:hide-all-dividers={hideAllDividers}
        >
          <slot name="content" />
        </div>
        {#if $$slots.footer}
          <div
            class="modal-footer"
            class:new-layout={newLayout}
            class:reduce-space={reduceSpace}
            class:hide-all-dividers={hideAllDividers}
            class:rounded-borders={roundedBorders}
          >
            <slot name="footer" />
          </div>
        {/if}
      </div>
    </div>
  </div>
  {#if showBackdrop}
    <div class="modal-backdrop show" transition:fade={{duration: 300}} />
  {/if}
{/if}

<style lang="postcss">
  .modal {
    display: block;
    overflow-y: auto;
  }

  .modal-dialog {
    overflow-y: initial;

    &.new-layout {
      max-width: 32.5rem !important;
    }

    &.medium-content {
      max-width: 25rem !important;
    }

    &.large-content {
      max-width: 50rem !important;
    }

    &.xl-content {
      max-width: 70rem !important;
    }
  }

  :global(.noscroll) {
    overflow: hidden;
  }

  .modal {
    &.new-layout {
      background: rgba(0, 0, 0, 0.3);
      box-shadow: 0 0.065rem 0.25rem rgba(0, 0, 0, 0.6);
      backdrop-filter: none;
    }
  }

  .modal-header {
    &.new-layout {
      padding: 1.25rem 1.5rem 1rem;
      border-bottom: 0.065rem solid #eaecf0 !important;
    }

    &.no-divider {
      border-bottom: 0;
    }

    &.reduce-space {
      padding-bottom: 0;
    }

    &.hide-all-dividers {
      border-bottom: 0 !important;
    }
  }

  .modal-body {
    &.new-layout {
      padding: 1rem 1.5rem;
    }

    &.reduce-space {
      padding-top: 0;
      padding-bottom: 0;
    }
  }

  .modal-content {
    &.new-layout {
      box-shadow: none;
    }
  }

  .modal-footer {
    &.new-layout {
      background: white;
      border-top: 0.065rem solid #eaecf0 !important;
      padding: 1rem 1.5rem;
    }

    &.hide-all-dividers {
      border-top: 0 !important;
    }

    &.reduce-space {
      padding-top: 0;
    }
  }

  .modal-body {
    &.scrollable {
      max-height: 55vh;
      overflow-y: auto;
      margin: 0.2rem 0.2rem 0.2rem 0.2rem;
      padding: 1rem 1.3rem;
    }

    &.scrollable::-webkit-scrollbar {
      width: 0.4rem;
    }

    &.scrollable::-webkit-scrollbar-track {
      background: transparent;
      border-radius: 1rem;
    }

    &.scrollable::-webkit-scrollbar-thumb {
      background: #3f43503d;
      border-radius: 1rem;

      &:hover {
        background: #3f43505d;
      }
    }
  }

  .modal-content {
    &.rounded-borders {
      border-radius: 0.5rem;
    }
  }

  .modal-footer {
    &.rounded-borders {
      border-radius: 0.5rem !important;
    }
  }
</style>
