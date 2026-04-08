<script lang="ts">
  import type {ITeamMember} from 'Types/teams';
  import {alerts} from 'Store/globalStore';
  import {
    selectedMember,
    showRemoveConfirmationModal,
    showPermissionsModal,
    currentMemberSelectedPermissions,
    userCanDelete,
    user,
    userCanEdit,
    resendInviteEmail,
  } from 'Store/teamsPageStore';

  export let member: ITeamMember = {
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    permissions: [],
  };

  const togglePermissionsModel = () => {
    selectMember();
    showPermissionsModal.update(n => !n);
  };

  const toggleRemoveModal = () => {
    selectMember();
    showRemoveConfirmationModal.update(n => !n);
  };

  const resendInvite = async () => {
    if (await resendInviteEmail(member.id)) {
      alerts.add('success', `Invitation email re-sent to ${member.email}`);
    } else {
      alerts.add(
        'danger',
        'An error occurred while sending the email to the team member. Please try again or contact support.'
      );
    }
  };

  const selectMember = () => {
    selectedMember.set(member);
    currentMemberSelectedPermissions.set(member.permissions);
  };
</script>

<div class="dropdown">
  <button
    class="btn btn-sm btn-link dropdown-toggle"
    type="button"
    id="actionsDropdown"
    data-toggle="dropdown"
    data-testid="dropdown-button"
  >
    Actions
  </button>
  <div class="dropdown-menu" data-testid="dropdown-menu">
    {#if $userCanEdit}
      <button class="dropdown-item btn-sm" on:click={togglePermissionsModel}>
        Edit Permissions
      </button>
    {/if}

    <button class="dropdown-item btn-sm" on:click={resendInvite}>
      Resend Invite
    </button>

    {#if $userCanDelete && $user && member.email !== $user.email}
      <button
        class="dropdown-item text-danger btn-sm"
        on:click={toggleRemoveModal}
      >
        Remove
      </button>
    {/if}
  </div>
</div>
