import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import {currentEnterpriseId} from 'Store/enterpriseStore';

export const removeTeamMember = async (memberId: number): Promise<void> => {
  const response = await internalApi.delete(
    `enterprises/${get(currentEnterpriseId)}/settings/remove_member/${memberId}`
  );

  if (!response.ok) {
    const errorMessage = await response.json();
    throw new Error(errorMessage.message);
  }
};
