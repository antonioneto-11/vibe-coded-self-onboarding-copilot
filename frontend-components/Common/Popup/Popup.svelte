<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {fly} from 'svelte/transition';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let open: boolean = true;

  const dispatch = createEventDispatcher();

  const onHandleClose = (): void => {
    dispatch('close');
  };
</script>

{#if open}
  <div
    class="popup-wrapper"
    in:fly={{y: 300, duration: 300}}
    out:fly={{y: 300, duration: 300}}
    data-testId="popup-wrapper"
  >
    <div class="popup-container">
      <div class="image-container" data-testId="popup-image">
        <slot name="image" />
      </div>
      <div class="body">
        <div class="content" data-testId="popup-content">
          <slot name="content" />
        </div>
        <div
          class="close-button"
          use:accessibilityClick={onHandleClose}
          data-testId="close-button"
        >
          <span aria-hidden="true">&times;</span>
        </div>
      </div>
    </div>
  </div>
{/if}

<style lang="scss">
  .popup-wrapper {
    position: sticky;
    display: flex;
    align-items: center;
    justify-content: center;
    bottom: 10px;
    left: 0;
    right: 0;
    width: 100%;
  }

  .popup-container {
    display: inline-flex;
    padding: 1rem;
    align-items: center;
    gap: 1rem;
    border-radius: 1rem;
    border: 0.063rem solid #eaecf0;
    background: #fafaf9;
    box-shadow:
      0 0.75rem 1rem -0.25rem rgba(16, 24, 40, 0.08),
      0 0.25rem 0.375rem -0.125rem rgba(16, 24, 40, 0.03);
    max-width: 870px;

    & .body {
      display: flex;
      align-items: flex-start;

      & .close-button {
        font-size: 1.2rem;
      }
    }
  }

  .content {
    margin-top: 1rem;
  }

  .close-button {
    display: flex;
    justify-content: center;
    height: 2.5rem;
    width: 2.5rem;
    align-items: flex-start;
    border-radius: 1.75rem;
    padding: 0.313rem 0.85rem 0.313rem 0.938rem;
    cursor: pointer;
    transition: all 0.1s ease-in-out;
    color: #667085;

    &:hover,
    :focus {
      background: #f5f5f4;
    }
  }
</style>
