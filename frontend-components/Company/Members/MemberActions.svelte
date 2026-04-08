<script lang="ts">
  import {createEventDispatcher, onMount} from 'svelte';

  import AngleDown from 'Components/Common/icons/AngleDown.svelte';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import EditRounded from 'Components/Common/icons/EditRounded.svelte';
  import EditTagsModal from 'Components/Company/Members/Tags/EditTagsModal.svelte';
  import ArrowDropDown from 'Components/Common/icons/ArrowDropDown.svelte';
  import ActionButton from 'Components/Common/DataTable/ActionButton.svelte';
  import InvitationReminder from 'Components/Company/Members/AddMember/InvitationReminder.svelte';
  import NewInvitationReminder from 'Components/Company/Members/AddMember/new/NewInvitationReminder.svelte';

  import {newStyleStore} from 'Store/newStyleStore';
  import {companyPortalsStore} from 'Store/companiesStore';
  import {
    confirmationModalStore,
    showEditTagsModal,
    defaultAction,
  } from 'Utility/companies/engage/ActionButtonUtilities';
  import type {BulkActionType} from 'Types/Engage/ActionButtonTypes';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';

  export let resetTable: Function = () => {};
  export let disableActions: boolean = false;
  export let actions: BulkActionType[] = [];
  export let isReservation: boolean = false;

  let isExpanded: boolean = false;
  let dropdownButton: HTMLElement;
  let dropdownBox: HTMLElement;

  const dispatch = createEventDispatcher();

  const handleClickOutside = (event: Event): void => {
    const target = event.target as HTMLElement;
    if (
      event &&
      !(dropdownBox?.contains(target) || dropdownButton?.contains(target))
    ) {
      isExpanded = false;
    }
  };

  const closeModal = (): void => {
    confirmationModalStore.set(defaultAction);
  };

  const handleMembersAction = (): void => {
    dispatch('action', {
      eventName: $confirmationModalStore.eventName,
      dealId: $confirmationModalStore.dealId,
    });

    if ($confirmationModalStore.show) {
      closeModal();
    }
  };

  const handleExpand = (): void => {
    isExpanded = !isExpanded;
  };

  $: memberActions = actions.map(action => {
    if (action.id === 'send-invitation-reminder') {
      return {
        ...action,
        disabled: !$membersFilterStore.some(member => member.guest_enabled),
      };
    }
    return action;
  });

  const invitationReminderComponent = $newStyleStore
    ? NewInvitationReminder
    : InvitationReminder;

  onMount(async (): Promise<void> => {
    window.addEventListener('click', evt => handleClickOutside(evt));
    await companyPortalsStore.getPortals(true);
  });
</script>

<div class="dropdown">
  <button
    bind:this={dropdownButton}
    class={$newStyleStore ? 'dropdown-button-new' : 'btn dropdown-button'}
    class:expanded={isExpanded}
    type="button"
    id="dropdownMenuButton"
    data-toggle="dropdown"
    aria-haspopup="true"
    aria-expanded="false"
    on:click={handleExpand}
    data-testid="actions-button"
  >
    {#if $newStyleStore}
      Bulk actions
      <ArrowDropDown />
    {:else}
      <EditRounded />
      Actions
      <AngleDown />
    {/if}
  </button>
  <div
    bind:this={dropdownButton}
    class="dropdown-menu"
    aria-labelledby="dropdownMenuButton"
  >
    {#each memberActions as action}
      <ActionButton
        id={action.id}
        name={action.name}
        disabled={disableActions || action.disabled}
        subItems={$companyPortalsStore}
        reduceMargin={isReservation}
        on:click={event => {
          action.onClick(event);
          if (!action.modalId) handleMembersAction();
        }}
      />
    {/each}
  </div>
</div>
<EditTagsModal on:reset-table={resetTable()} bind:isOpen={$showEditTagsModal} />
<ConfirmationModal
  bind:show={$confirmationModalStore.show}
  action={handleMembersAction}
  message={$confirmationModalStore.message}
  textBody={$confirmationModalStore.description}
  textButton={$confirmationModalStore.buttonName}
  buttonColor={$confirmationModalStore.buttonColor}
  on:close={() => closeModal()}
/>
<svelte:component this={invitationReminderComponent} />

<style lang="postcss">
  .dropdown-button {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: white;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    margin: 0 0.5rem;
    position: relative;
    min-width: 100%;
    transition: border-radius 0.8s ease;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    width: fit-content;

    &:focus {
      box-shadow: none;
    }

    & :global(path) {
      stroke: #344054;
    }

    &.expanded {
      border-radius: 0.25rem 0.25rem 0 0;
    }
  }

  .dropdown-button-new {
    display: flex;
    padding: 0.5rem 1rem;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    border-radius: 9999px;
    background: rgba(238, 242, 242, 0);
    border: none;
    color: #99a5b9;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1rem;

    &:focus {
      outline: none;
    }
  }

  .dropdown-menu {
    padding: 0 !important;
    border-radius: 0 0 0.25rem 0.25rem !important;
    min-width: auto !important;
    margin: 0 !important;
    border-top: none !important;
  }
</style>
