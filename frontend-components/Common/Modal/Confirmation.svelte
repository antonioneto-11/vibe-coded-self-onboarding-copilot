<script lang="ts">
  import CloseIcon from 'Components/Common/icons/CloseIcon.svelte';
  import {fade} from 'svelte/transition';
  import {createEventDispatcher} from 'svelte';
  import {modalIcons} from './modalIcons';

  export let action: (event: Event) => void;
  export let show: boolean;
  export let message: string = '';
  export let textBody: string =
    'Once deleted you will not be able to recover it.';
  export let textButton: string = 'Ok';
  export let iconName: keyof typeof modalIcons = null;
  export let isButtonDisabled: boolean = false;
  export let buttonColor: string = '#d92d20';
  export let showSubmitButton: boolean = true;
  export let showCancelButton: boolean = true;

  export let confirmationModalTestId = 'confirmation-modal';
  export let submitButtonTestId = 'confirmation-modal-submit-action-button';

  const dispatch = createEventDispatcher();

  export let cancelButtonLabel: string = 'Cancel';

  const closeModal = () => {
    dispatch('close');
    show = false;
  };
</script>

{#if show}
  <div
    class="modal"
    in:fade={{duration: 250}}
    out:fade={{duration: 250}}
    data-testid={confirmationModalTestId}
  >
    <div class="wrapper">
      <div class="modal__content">
        <div class="modal__description">
          <div class="modal__title">
            <span>{message}</span>
            <button
              class="btn close-button"
              on:click={closeModal}
              data-testid="close-modal-icon"
            >
              <CloseIcon />
            </button>
          </div>
          <div class="modal__text-container">
            {#if iconName}
              <div class="modal__icon" data-testid="icon-container">
                <svelte:component this={modalIcons[iconName]} />
              </div>
            {/if}
            <div class="modal__text">{textBody}</div>
          </div>
        </div>
      </div>
      <div class="actions">
        {#if showCancelButton}
          <button class="modal__button" on:click={closeModal}
            >{cancelButtonLabel}</button
          >
        {/if}
        {#if showSubmitButton}
          <button
            class="modal__button modal__button--confirm"
            style="background-color: {buttonColor};"
            disabled={isButtonDisabled}
            data-testid={submitButtonTestId}
            on:click|preventDefault={action}>{textButton}</button
          >
        {/if}
      </div>
    </div>
  </div>
{/if}

<style lang="postcss">
  .modal__text-container {
    display: flex;
  }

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
    background: rgba(0, 0, 0, 0.66);
    z-index: 2000;
    backdrop-filter: none;
  }

  .wrapper {
    background: #ffffff;
    box-shadow: 0 0.065rem 0.25rem rgba(0, 0, 0, 0.4);
    border-radius: 0.25rem;
    max-width: 32.5rem;
    margin: 0 0.625rem;
  }

  .modal__content {
    display: flex;
    align-items: flex-start;
    padding: 1.25rem 1.5rem 1rem 1.5rem;
  }

  .modal__description {
    display: flex;
    flex-direction: column;
    word-break: break-word;
  }

  .modal__title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    color: #101828;
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }

  .modal__text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    padding-right: 1.25rem;
    margin-bottom: 1rem;
  }

  .modal__icon {
    margin-right: 1rem;
    width: 25px;
  }

  .actions {
    display: flex;
    justify-content: flex-end;
    border-top: 0.065rem solid #eaecf0;
    padding: 1.25rem 1.5rem 1rem 1.5rem;
  }

  .modal__button {
    padding: 0.625rem 1rem;
    background: #ffffff;
    border: 0.065rem solid #d9d9d9;
    box-sizing: border-box;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;

    &:focus {
      outline: none;
    }
  }

  .modal__button--confirm {
    color: white;
    border: none;
    margin-left: 0.5rem;
  }

  .close-button {
    & :global(path) {
      stroke: #667085;
    }
  }
</style>
