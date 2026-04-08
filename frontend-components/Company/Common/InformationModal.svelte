<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import ErrorIcon from './icons/ErrorIcon.svelte';
  import SuccessIcon from './icons/SuccessIcon.svelte';
  import WarningIcon from './icons/WarningIcon.svelte';

  const dispatch = createEventDispatcher();

  export let show: boolean;
  export let title: string = '';
  export let body: string = '';
  export let type: string = '';

  const closeModal = () => {
    show = false;
    dispatch('action');
  };
</script>

{#if show}
  <div class="modal">
    <div class="wrapper">
      <div class="modal__content">
        <div class="modal__icon">
          {#if type === 'success'}
            <SuccessIcon />
          {:else if type === 'error'}
            <ErrorIcon />
          {:else}
            <WarningIcon />
          {/if}
        </div>
        <div class="modal__description">
          <span class="modal__title mb-4">{title}</span>
          <span class="modal__text">{body}</span>
        </div>
      </div>
      <div class="actions">
        <button class="modal__button" on:click={closeModal}>Ok</button>
      </div>
    </div>
  </div>
{/if}

<style lang="postcss">
  .modal {
    display: flex;
    position: fixed;
    top: 0;
    left: 0;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.6);
    z-index: 2000;
  }

  .wrapper {
    background: #ffffff;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.4);
    border-radius: 0.25rem;
    max-width: 45rem;
    padding: 2.125rem 2rem 1.5rem 2.125rem;
    margin: 0 0.625rem;

    @media screen and (min-width: 768px) {
      min-width: 400px;
    }
  }

  .modal__content {
    display: flex;
    align-items: flex-start;
  }

  .modal__icon {
    margin-right: 1rem;
  }

  .modal__description {
    display: flex;
    flex-direction: column;
  }

  .modal__title {
    font-weight: 600;
    font-size: 1rem;
    line-height: 1.5rem;
  }

  .modal__text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.5rem;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    margin-top: 1.5rem;
  }

  .modal__button {
    color: white;
    background: #2e9990;
    padding: 5px 1rem;
    border: none;
    box-sizing: border-box;
    border-radius: 0.25rem;
    margin-left: 0.5rem;

    &:focus {
      outline: 0;
    }
  }
</style>
