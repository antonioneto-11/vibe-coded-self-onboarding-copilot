import {
  SectionName,
  TeamStepName,
  launchChecklistStore,
} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
import {alerts} from 'Store/globalStore';
import {navLinksStore} from 'Store/navLinksStore';
import {
  currentMemberSelectedPermissions,
  existingRoles,
  selectedMember,
  teamMembers,
} from 'Store/teamsPageStore';
import {ErrorCode} from 'Utility/deals/teams/errorCode';
import {updateTeamMemberPermissions} from 'Utility/deals/teams/updateTeamMemberPermissions';
import {get} from 'svelte/store';

const updateMemberListPermissions = (updatedPermissions: string[]) => {
  currentMemberSelectedPermissions.set(updatedPermissions);

  teamMembers.update(existingMembers =>
    existingMembers.map(member =>
      member.id === get(selectedMember).id
        ? {...member, permissions: get(currentMemberSelectedPermissions)}
        : member
    )
  );
};

const clearMember = () => {
  selectedMember.set({
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    permissions: [],
  });
  currentMemberSelectedPermissions.set([]);
};

const updateUniquePerDealPermissions = () => {
  const uniqueRoles = get(existingRoles)
    .filter(role => {
      return (
        get(currentMemberSelectedPermissions).includes(role.name) &&
        role.unique_per_deal === true
      );
    })
    .map(role => role.name);

  teamMembers.update(existingMembers =>
    existingMembers.map(member =>
      member.id === get(selectedMember).id
        ? member
        : {
            ...member,
            permissions: member.permissions.filter(
              permission => !uniqueRoles.includes(permission)
            ),
          }
    )
  );
};

export const saveMember = async (props: {isEditting: boolean}) => {
  currentMemberSelectedPermissions.set([
    ...get(currentMemberSelectedPermissions),
    'Member',
  ]);

  try {
    const updatedMember = await updateTeamMemberPermissions({
      id: get(selectedMember).id,
      permissions: get(currentMemberSelectedPermissions),
    });

    if (!updatedMember) {
      throw new Error(
        'An error occurred updating the team member. Please try again or contact support'
      );
    }

    updateMemberListPermissions(Object.values(updatedMember));
    updateUniquePerDealPermissions();

    if (props.isEditting)
      alerts.add('success', 'Team member successfully updated', true, true);
  } catch (error) {
    if (error instanceof Error) {
      let errorMessage: string;

      switch (error.message) {
        case ErrorCode.SIGNATORY_IS_INVESTOR:
          errorMessage = `The user with this email address (${
            get(selectedMember).email
          }) is already an investor in this deal. Please assign the signatory role to another user.`;

          break;

        default:
          errorMessage = error.message;

          break;
      }

      alerts.add('danger', errorMessage, true, true);
    }
  } finally {
    clearMember();

    await navLinksStore.fetchNavLinks();
  }
};

export const updateTeamSectionLaunchChecklistSteps = () => {
  const isPaymentAdminAssigned = hasMemberRole('Payment Admin');

  const isReviewerAssigned = hasMemberRole('Reviewer');

  launchChecklistStore.updateProgress(
    SectionName.TEAM,
    TeamStepName.ASSIGN_A_PAYMENT_ADMIN,
    isPaymentAdminAssigned
  );

  launchChecklistStore.updateProgress(
    SectionName.TEAM,
    TeamStepName.ASSIGN_A_REVIEWER,
    isReviewerAssigned
  );
};

const hasMemberRole = (role: string) => {
  const currentTeamMembers = get(teamMembers);

  return currentTeamMembers.some(member => {
    return member.permissions.includes(role);
  });
};
