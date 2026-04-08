<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let isOpened: boolean = false;
  export let large: boolean = false;
  export let showBackdrop: boolean = true;
  export let title: string = '';
  export let showHeader: boolean = true;

  const closeModal = () => {
    isOpened = false;
    dispatch('closeModal', {isOpened});
  };
</script>

{#if isOpened}
  <div
    class="modal"
    tabindex="-1"
    role="dialog"
    aria-labelledby="modalLabel"
    aria-hidden={false}
    data-testid="modal-opened"
  >
    <div class="modal-dialog" role="document" class:modal-lg={large}>
      <div class="modal-content">
        {#if showHeader}
          <div class="modal-header">
            <h5 class="modal-title" id="modalLabel">{title}</h5>
            <button
              type="button"
              class="close"
              data-dismiss="modal"
              aria-label="Close"
              on:click={closeModal}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
        {/if}
        <slot />
      </div>
    </div>
  </div>
  {#if showBackdrop}
    <div class="modal-backdrop show" />
  {/if}
{/if}

<style>
  .modal {
    display: block;
    overflow-y: scroll;
  }
</style>
