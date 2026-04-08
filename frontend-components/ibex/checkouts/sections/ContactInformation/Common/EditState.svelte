<script lang="ts">
  import CloseStateDetails from 'Components/ibex/checkouts/sections/ContactInformation/Common/CloseStateDetails.svelte';

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let store: any;
  export let editCallback: Function = undefined;
  export let deleteCallback: Function = undefined;
  export let cardLabel: string = '';
</script>

<div class="edit-card" data-testid="edit-card">
  <div class="card-label mx-2" data-testid="card-label">
    {cardLabel}
    <div>
      {#if deleteCallback}
        <button
          class="btn btn-link whitelabeled-link"
          data-testid="delete-button"
          on:click={async () => await deleteCallback()}
        >
          Delete
        </button>
      {/if}
      {#if editCallback}
        <button
          class="btn btn-link whitelabeled-link"
          data-testid="edit-button"
          on:click={() => editCallback()}
        >
          Edit
        </button>
      {/if}
    </div>
  </div>
  <CloseStateDetails {store} />
</div>

<style lang="postcss">
  .edit-card {
    padding: 1rem;
    background: var(--dm-bg-primary-color, var(--palettes-neutral-25, #fcfcfd));
    border: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-75, #eaecf0));
    border-radius: 4px;
    margin-bottom: 1rem;
  }
  .card-label {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    font-weight: 600;
    font-size: 1rem;
    line-height: 1.5rem;
    color: var(--dm-text-primary-color, var(--palettes-neutral-950, #1d2939));
  }
</style>
