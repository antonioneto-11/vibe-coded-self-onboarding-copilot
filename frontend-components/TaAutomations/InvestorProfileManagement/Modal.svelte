<script lang="ts">
  import {
    profileManagementModalOpen,
    currentStage,
    actionButtonsVisible,
    actions,
  } from 'Store/taAutomations/investorProfileManagement';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {Modal} from 'Catalyst/components/Modal';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import NewProfileForm from 'Components/TaAutomations/InvestorProfileManagement/NewProfile/Form.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';
  import {entity, selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {currentUserId} from 'Store/currentUserIdStore';
  import {slide} from 'svelte/transition';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import Notifications from 'Components/Common/Notifications.svelte';
  import ModalContent from 'Components/TaAutomations/InvestorProfileManagement/ModalContent.svelte';

  export let userId: number;
  export let userEmail: string;

  currentUserId.set(userId);
  currentStage.set(null);

  const handleClose = () => {
    actionButtonsVisible.set(false);
    entity.set(defaultEntity());
    selectedProfileId.set(null);
  };
</script>

<CatalystApp>
  <Modal
    bind:open={$profileManagementModalOpen}
    title="Investor Profiles"
    size="xl"
    on:close={handleClose}
  >
    <div
      slot="body"
      class="h-full w-full min-h-[45rem] rounded-br-2xl justify-start items-start inline-flex"
      data-testid="profile-management-modal-content"
    >
      {#await profilesStore.fetchAllProfiles(userId)}
        <div class="w-full h-full flex items-center justify-center loading">
          <Spinner size={'sm'} />
        </div>
      {:then}
        <ModalContent {userEmail} />
        {#if $currentStage}
          <div class="flex-1 min-h-full bg-[#fcfcfd] p-4">
            {#key $selectedProfileId}
              <NewProfileForm />
            {/key}
          </div>
        {/if}
      {/await}
    </div>
  </Modal>
  {#if $actionButtonsVisible}
    <div
      class="fixed inset-x-0 w-fit mx-auto bottom-4 z-[60] block"
      data-testid="actions-container"
      transition:slide
    >
      <FloatingFormActions
        secondaryAction
        on:secondary-action={() => $actions.secondaryAction()}
        on:primary-action={() => $actions.primaryAction()}
        primaryLabel={$actions.primaryActionText}
        secondaryLabel={$actions.secondaryActionText}
        disabled={$actions.primaryActionDisabled}
      />
    </div>
  {/if}
  {#if $profileManagementModalOpen}
    <Notifications wrapperClass="relative z-[60]" />
  {/if}
</CatalystApp>
