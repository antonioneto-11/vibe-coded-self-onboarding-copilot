import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import {currentEnterpriseId} from 'Store/enterpriseStore';

export const updateTeamMember = async (
  teamMemberId: number,
  accessible_deal_ids: number[],
  admin_role = false
): Promise<void> => {
  const response = await internalApi.put(
    `enterprises/${get(currentEnterpriseId)}/settings/team/${teamMemberId}`,
    {
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({accessible_deal_ids, admin_role}),
    }
  );

  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.message);
  }
};
