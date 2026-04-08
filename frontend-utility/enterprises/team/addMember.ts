import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {
  EnterpriseTeamMember,
  EnterpriseTeamMemberResponse,
} from 'Types/Enterprise/teams';
import {currentEnterpriseId} from 'Store/enterpriseStore';

export const postAddTeamMember = async (
  teamMemberParams: EnterpriseTeamMember
): Promise<EnterpriseTeamMemberResponse> => {
  const response = await internalApi.post(
    `enterprises/${get(currentEnterpriseId)}/settings/add_member`,
    {
      body: JSON.stringify(teamMemberParams),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const errorMessage = await response.json();
    throw new Error(errorMessage.message);
  }

  const teamMember = (await response.json()) as EnterpriseTeamMemberResponse;

  return teamMember;
};
