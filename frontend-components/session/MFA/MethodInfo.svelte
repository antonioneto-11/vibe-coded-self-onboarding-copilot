<script lang="ts">
  import DeleteIcon from 'Components/Common/icons/DeleteIcon.svelte';
  import ConfirmationModal from 'Components/session/MFA/common/ConfirmationModal.svelte';
  import {deleteTwoFactorChannel} from 'Store/session/MFA/authenticationStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let title: string = '';
  export let description: string = '';
  export let channel: string = '';

  let showConfirmationModal: boolean = false;

  const toggleConfirmationModal = (): void => {
    showConfirmationModal = !showConfirmationModal;
  };

  const deleteChannel = async () => {
    await deleteTwoFactorChannel(channel);
    showConfirmationModal = false;
  };
</script>

<div class="info-container" data-testId="method-info-container">
  <div data-testId="method-info-icon">
    <slot name="icon" />
  </div>

  <div class="info-content">
    <div class="info-title">{title}</div>
    <div class="info-description">
      <p>{description}</p>
    </div>
  </div>

  <div
    class="delete-icon"
    use:accessibilityClick={() => toggleConfirmationModal()}
    data-testId="delete-icon"
  >
    <DeleteIcon />
  </div>
</div>

<ConfirmationModal
  bind:isOpen={showConfirmationModal}
  title="Remove authenticator"
  description="You won't be able to use your Authenticator app to sign in. Are you sure you want to remove authenticator?"
  toggleModal={toggleConfirmationModal}
  onSubmit={deleteChannel}
/>

<style lang="scss">
  .info-container {
    display: flex;
    flex-direction: row;
    padding-top: 0.5rem;
    gap: 0.5rem;
  }
  .info-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    flex: 1 0 0;
    line-height: 1.25rem;
  }

  .info-title {
    font-size: 0.875rem;
    font-weight: 500;
  }

  .info-description {
    color: #344054;
    font-size: 0.75rem;
    font-weight: 400;
  }

  .delete-icon {
    cursor: pointer;
  }
</style>
