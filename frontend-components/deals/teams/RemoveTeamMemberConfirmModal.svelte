<script lang="ts">
  import {
    SectionName,
    TeamStepName,
    launchChecklistStore,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {alerts} from 'Store/globalStore';
  import {navLinksStore} from 'Store/navLinksStore';
  import {
    showRemoveConfirmationModal,
    selectedMember,
    deal,
    teamMembers,
    deleteMember,
    currentMemberSelectedPermissions,
  } from 'Store/teamsPageStore';

  const closeModal = () => {
    selectedMember.set({
      id: null,
      firstName: '',
      lastName: '',
      email: '',
      permissions: [],
    });
    showRemoveConfirmationModal.set(false);
    currentMemberSelectedPermissions.set([]);
  };

  const isMemberSignatory = (memberPermissions: Array<string>) => {
    return memberPermissions.includes('Signatory');
  };

  const removeMember = async () => {
    if (isMemberSignatory($selectedMember.permissions)) {
      alerts.add(
        'danger',
        'You need to keep at least one Signatory. If you want to reassign the Signatory, please assign another team member as Signatory.'
      );
    } else if (await deleteMember($selectedMember.id)) {
      teamMembers.update(existingMembers =>
        existingMembers.filter(member => member.id !== $selectedMember.id)
      );

      updateTeamSectionChecklist();

      alerts.add('success', 'Team member successfully removed');
    } else {
      alerts.add(
        'danger',
        'An error occurred removing the team member. Please try again or contact support'
      );
    }
    closeModal();
    await navLinksStore.fetchNavLinks();
  };

  const updateTeamSectionChecklist = () => {
    if ($selectedMember.permissions.includes('Payment Admin')) {
      launchChecklistStore.updateProgress(
        SectionName.TEAM,
        TeamStepName.ASSIGN_A_PAYMENT_ADMIN,
        false
      );
    }
    if ($selectedMember.permissions.includes('Reviewer')) {
      launchChecklistStore.updateProgress(
        SectionName.TEAM,
        TeamStepName.ASSIGN_A_REVIEWER,
        false
      );
    }
  };

  const dealTitle = () => {
    return $deal ? $deal.title : '';
  };

  const memberFullName = () => {
    return `${$selectedMember.firstName} ${$selectedMember.lastName}`;
  };
</script>

<div
  class="modal"
  tabindex="-1"
  data-testid="remove_member_modal"
  style="display: {$showRemoveConfirmationModal ? 'block' : 'none'}"
>
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-body">
        <h4 class="text-muted">
          Remove <strong>{memberFullName()}?</strong>
        </h4>

        <p class="text-muted">
          Are you sure you would like to remove {memberFullName()} as a team member
          on {dealTitle()}? They will no longer be able to access investor
          information or view deal progress. They will still be able to access
          reports they have generated for this deal. If you change your mind
          later, you can simply re-invite them.
        </p>
      </div>

      <div class="modal-footer bg-lighter">
        <button class="btn btn-link text-primary" on:click={closeModal}>
          Cancel
        </button>
        <button class="btn btn-primary" on:click={removeMember}>
          Remove {memberFullName()}
        </button>
      </div>
    </div>
  </div>
</div>
