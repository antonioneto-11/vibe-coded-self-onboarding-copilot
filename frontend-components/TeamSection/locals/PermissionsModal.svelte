<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    showPermissionsModal,
    selectedMember,
    currentMemberSelectedPermissions,
    exclusiveRoles,
    selectedRoles,
    teamMembers,
    ErrorCode,
  } from 'Store/teamsPageStore';
  import type {Role} from 'Types/teams';
  import RoleTile from './RoleTile.svelte';
  import {onMount} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import {updateTeamSectionLaunchChecklistSteps} from '../helper';
  import {updateTeamMemberPermissions} from 'Utility/deals/teams/updateTeamMemberPermissions';
  import {navLinksStore} from 'Store/navLinksStore';

  export let roles: Role[] = [];

  $exclusiveRoles = roles.filter(r => r.exclusive);

  const brokerRole = {
    name: 'Broker',
    description: 'Create sub-portals, only access invited investors.',
    exclusive: false,
    unique_per_deal: false,
  };

  const closeModal = () => {
    selectedMember.set({
      id: null,
      firstName: '',
      lastName: '',
      email: '',
      permissions: [],
    });
    showPermissionsModal.set(false);
    currentMemberSelectedPermissions.set([]);
    selectedRoles.set([]);
  };

  const updateTeamMembers = async updatedMember => {
    currentMemberSelectedPermissions.set(Object.values(updatedMember));

    teamMembers.update(existingMembers =>
      existingMembers.map(member =>
        member.id === $selectedMember.id
          ? {...member, permissions: $currentMemberSelectedPermissions}
          : member
      )
    );

    updateTeamSectionLaunchChecklistSteps();

    await navLinksStore.fetchNavLinks();
  };

  const handleError = error => {
    if (error instanceof Error) {
      let errorMessage: string;

      switch (error.message) {
        case ErrorCode.SIGNATORY_IS_INVESTOR:
          errorMessage = `The user with this email address (${$selectedMember.email}) is already an investor in this deal. Please assign the signatory role to another user.`;

          break;

        default:
          errorMessage = error.message;

          break;
      }

      alerts.add('danger', errorMessage, true, true);
    }
  };

  const setPermissions = async () => {
    if ($selectedMember.id) {
      try {
        const updatedMember = await updateTeamMemberPermissions({
          id: $selectedMember.id,
          permissions: $selectedRoles,
        });

        if (!updatedMember) {
          throw new Error(
            'An error occurred updating the team member. Please try again or contact support'
          );
        }

        updateTeamMembers(updatedMember);

        alerts.add('success', 'Team member successfully updated', true, true);
      } catch (error) {
        console.log(error);
        handleError(error);
      }
      closeModal();
    } else {
      currentMemberSelectedPermissions.set($selectedRoles);
      showPermissionsModal.set(false);
    }
  };

  onMount(() => {
    $selectedRoles = $currentMemberSelectedPermissions;
  });
</script>

<Modal
  centered
  isOpen={$showPermissionsModal}
  large
  showDivider={false}
  close={closeModal}
>
  <div slot="title" class="title-wrapper">
    <div class="title">Permissions</div>
  </div>
  <div slot="content">
    <div class="permission-card-list">
      {#each roles as role}
        <RoleTile {role} />
      {/each}
      <RoleTile role={brokerRole} />
    </div>
    <div class="footer-container">
      <button class="btn btn-default" on:click={closeModal}>Cancel</button>
      <button class="btn btn-primary save-button" on:click={setPermissions}>
        Save
      </button>
    </div>
  </div>
</Modal>

<style lang="scss">
  .permission-card-list {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    align-content: flex-start;
    row-gap: 1rem;
    flex-wrap: wrap;
  }

  .title {
    color: #000;
    font-size: 1.125rem;
    font-weight: 600;
    line-height: 1.75rem;
  }

  .footer-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    margin-top: 2rem;
  }
</style>
