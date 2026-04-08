<script lang="ts">
  import type {EntityTypes} from 'Store/investorProfile/profilesStore';
  import switchProfiles from 'Utility/checkoutFlow/switchProfile';

  import Modal from 'Components/Common/Modal/Modal.svelte';
  import Button from 'Components/Common/Form/Button.svelte';

  export let onSubmit: () => Promise<void> = async () => {};
  export let isOpen: boolean = false;
  export let switchOptions: {from: EntityTypes; to: EntityTypes};

  const toggleModal = (): void => {
    isOpen = !isOpen;
  };

  let loading = false;
  const handleOnSubmit = async (): Promise<void> => {
    loading = true;
    await switchProfiles(switchOptions);
    await onSubmit();

    toggleModal();
    loading = false;
  };
</script>

<Modal
  bind:isOpen
  close={toggleModal}
  centered
  id="switch-profile-modal"
  class="switch-profile-modal"
>
  <div slot="title">
    <h6 data-testId="title-switch-profile">
      Want to switch to individual profile?
    </h6>
  </div>
  <div slot="content">
    <p class="text-information" data-testId="information-switch-profile">
      IRA profile doesn't allow for regular payment methods (Bank Transfer /
      Card Payment / Wire Transfer). Do you want to change profile to Individual
      Profile in order to pay with regular methods?
    </p>

    <div
      class="button-section d-flex align-items-end"
      data-testId="actions-switch-profile"
    >
      <Button
        label="Cancel"
        class="btn-primary btn-block cancel-button"
        id="cancel-switch-profile"
        disabled={loading}
        on:click={toggleModal}
      />
      <Button
        label="Switch to individual"
        class="btn-primary btn-block modal-button"
        id="submit-switch-profile"
        isLoading={loading}
        on:click={handleOnSubmit}
      />
    </div>
  </div>
</Modal>

<style lang="postcss">
  :global(.switch-profile-modal) {
    background-color: #344054b2;
    backdrop-filter: unset;

    & :global(.modal-content) {
      padding: 1rem;
      box-shadow: 0px 8px 8px -4px #10182808;

      & h6 {
        font-size: 1.125rem;
        color: #101828;
      }

      & .text-information {
        font-size: 0.8755rem;
        color: #667085;
      }

      & :global(.modal-body) {
        padding-top: unset;

        & .button-section {
          gap: 1rem;

          & :global(.cancel-button) {
            background-color: #ffffff;
            color: #344054;
            border: 1px solid #d0d5dd;
          }
        }
      }
    }
  }
</style>
