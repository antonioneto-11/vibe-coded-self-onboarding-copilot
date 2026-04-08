<script lang="ts">
  import ConfirmationModal from 'Components/session/MFA/common/ConfirmationModal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import {currentUser} from 'Store/engage/issuer/CompanyStore';
  import {disableMfa} from 'Store/session/MFA/authenticationStore';

  export let isOpen: boolean = false;
  export let showAuthMethods: boolean = false;
  export let isLoading: boolean = false;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
  };

  const handleDisableMfa = async (): Promise<void> => {
    isLoading = true;
    await disableMfa($currentUser.id);
    showAuthMethods = false;

    isLoading = false;
    toggleModal(false);
  };
</script>

<div class="disable-mfa-modal" data-testid="disable-mfa-container">
  <Button
    id="open-disable-modal-button"
    class="open-modal-button"
    roundedStyle
    on:click={() => toggleModal(true)}>Disable</Button
  >
  <div class="container" data-testid="disable-mfa-modal">
    <ConfirmationModal
      bind:isOpen
      bind:isLoading
      title="Disable 2 Factor Authentication"
      description="2 Factor Authentication adds another level of security to your account. Are you sure you want to disable 2 Factor Authentication?"
      {toggleModal}
      onSubmit={handleDisableMfa}
      submitButton="Disable"
    />
  </div>
</div>

<style lang="scss">
  .container {
    background-color: #fff;
  }

  .disable-mfa-modal {
    & :global(.open-modal-button) {
      border: 1px solid #eaf5f4;
      background-color: #eaf5f4;

      &:hover {
        background-color: #eaf5f4;
        color: #257a73;
      }
    }

    & :global(.subtitle) {
      margin-bottom: 1rem;
      padding-bottom: 0;
    }
  }
</style>
