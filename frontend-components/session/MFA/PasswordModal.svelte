<script lang="ts">
  import type {SvelteComponentTyped} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {ValidationMessage} from '@felte/reporter-svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import Input from 'Components/session/common/Input.svelte';
  import {
    setProps,
    displayMessage,
    updatePassword,
    validatePasswordStrength,
    inputName,
  } from 'Store/session/MFA/setupStore';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import {passwordValidationSchema} from 'Utility/session/passwordValidation';

  export let isOpen: boolean = false;
  export let toggleModal: Function;

  let errorList: Writable<Object> = writable({});
  let formEl: SvelteComponentTyped;
  let isValid: boolean = false;
  let currentPassword: string = '';
  let password: string = '';
  let confirmPassword: string = '';

  const onCancel = () => {
    currentPassword = '';
    password = '';
    confirmPassword = '';
    toggleModal(false);
  };

  const onSubmit = async () => {
    await updatePassword(password, currentPassword);
  };

  $: if (password.length === 0 && confirmPassword.length === 0) {
    displayMessage.set({
      message:
        'Choose a password that is 10-64 characters and contains at least one letter and one number.',
      strengthLevel: '',
      color: '',
    });
  } else {
    validatePasswordStrength(password);
  }
</script>

<div class="container" data-testid="password-modal">
  <Modal
    centered
    newLayout
    hideAllDividers
    reduceSpace
    {isOpen}
    close={onCancel}
    roundedBorders
  >
    <div slot="title" class="bold">
      <h5 class="modal-title" data-testid="modal-title">
        {$setProps.modalTitle}
      </h5>
      <p class="subtitle" data-testid="modal-description">
        {$setProps.modalDescription}
      </p>
    </div>
    <div slot="content">
      <Form
        schema={passwordValidationSchema}
        bind:valid={isValid}
        bind:this={formEl}
        bind:errorList
      >
        {#if !$currentUser.guest_enabled}
          <Input
            icon="none"
            showTooltip={false}
            id="currentPassword"
            name="currentPassword"
            type="password"
            placeholder="Current password"
            data-caps-lock-warning
            isValid={!$errorList?.['currentPassword']}
            tooltipListener={false}
            bind:value={currentPassword}
            onFocus={() => inputName.set('currentPassword')}
            onBlur={() => inputName.set('currentPassword')}
          />
        {/if}
        <Input
          icon="none"
          showTooltip={false}
          id="password"
          name="password"
          type="password"
          placeholder="New password"
          data-caps-lock-warning
          isValid={!$errorList?.['password']}
          tooltipListener={false}
          bind:value={password}
          onFocus={() => inputName.set('password')}
          onBlur={() => inputName.set('password')}
        />
        <Input
          icon="none"
          showTooltip={false}
          id="confirmPassword"
          type="password"
          name="confirmPassword"
          placeholder="Confirm password"
          data-caps-lock-warning
          isValid={!$errorList?.['confirmPassword']}
          tooltipListener={false}
          bind:value={confirmPassword}
          onFocus={() => inputName.set('confirmPassword')}
          onBlur={() => inputName.set('confirmPassword')}
        />
        {#if $errorList?.[$inputName]}
          <ValidationMessage for={$inputName} let:messages={message}>
            {#if message}
              <p class="validation-message" data-testid="validation-message">
                {message}
              </p>
            {/if}
          </ValidationMessage>
        {:else}
          <p
            class={`subtitle ${$displayMessage.color}`}
            data-end={$displayMessage.strengthLevel}
            data-testid="status-message"
          >
            {$displayMessage.message}
          </p>
        {/if}
      </Form>
    </div>
    <div slot="footer" class="footer-button">
      <div class="w-100">
        <button
          class="btn btn-outline-primary modal-button"
          on:click={onCancel}
          data-testid="modal-cancel-button"
        >
          Cancel
        </button>
      </div>
      <div class="w-100">
        <button
          class="btn btn-primary modal-button"
          data-testid="modal-submit-button"
          disabled={!isValid}
          on:click={onSubmit}
        >
          {$setProps.modalTitle}
        </button>
      </div>
    </div>
  </Modal>
</div>

<style lang="scss">
  .modal-title {
    color: #101828;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.75rem;
  }
  .subtitle {
    color: #667085;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
    padding-bottom: 0.5rem;
    padding-top: 0.5rem;
  }

  .footer-button {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 0.6rem;
    padding-top: 0;
  }

  .modal-button {
    width: 100%;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5rem;
    padding: 0.625rem 1.125rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }

  .validation-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    width: 100%;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
  }

  .success::after {
    content: attr(data-end);
    color: #039855;
  }

  .warning::after {
    content: attr(data-end);
    color: #f79009;
  }

  .red {
    color: #d92d20;
  }
</style>
