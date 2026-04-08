import type {OnboardingStage} from 'Store/servePaymentsStore';
import {
  currentMemberSelectedPermissions,
  selectedMember,
  teamMembers,
  teamMembersAssignedRole,
} from 'Store/teamsPageStore';
import {get} from 'svelte/store';
import {
  SectionName,
  TeamStepName,
  launchChecklistStore,
} from './launchChecklist/launchChecklistStore';
import type {SavedMember} from 'Store/teamsPageStore';

export const isEscrow = (stage: OnboardingStage) => {
  return stage.startsWith('escrow') || stage === 'pass';
};

export const assignedRoles = () => ({
  isSignatoryAssigned: get(teamMembersAssignedRole).is_signatory_assigned,
  isPaymentAdminAssigned: get(teamMembersAssignedRole)
    .is_payment_admin_assigned,
  isReviewerAssigned: get(teamMembersAssignedRole).is_reviewer_assigned,
});

export const updateChecklistRoles = () => {
  // Updating Signatory step
  const isSignatoryAssigned = get(teamMembers).some(member =>
    member.permissions.includes('Signatory')
  );
  launchChecklistStore.updateProgress(
    SectionName.TEAM,
    TeamStepName.ASSIGN_A_SIGNATORY,
    isSignatoryAssigned
  );

  // Updating Payment Admin step
  const isPaymentAdminAssigned = get(teamMembers).some(member =>
    member.permissions.includes('Payment Admin')
  );
  launchChecklistStore.updateProgress(
    SectionName.TEAM,
    TeamStepName.ASSIGN_A_PAYMENT_ADMIN,
    isPaymentAdminAssigned
  );

  // Updating Reviewer step
  const isReviewerAssigned = get(teamMembers).some(member =>
    member.permissions.includes('Reviewer')
  );
  launchChecklistStore.updateProgress(
    SectionName.TEAM,
    TeamStepName.ASSIGN_A_REVIEWER,
    isReviewerAssigned
  );
};

export const incrementMemberList = (savedMember: SavedMember) => {
  teamMembers.update(existingMembers => [
    ...existingMembers,
    {
      id: get(selectedMember).id,
      email: savedMember.user.email,
      firstName: savedMember.user.profile.first_name,
      lastName: savedMember.user.profile.last_name,
      permissions: get(currentMemberSelectedPermissions),
    },
  ]);
};
