import type {ITeamMember} from 'Types/teams';
import {fetchWithAuth} from 'Utility/fetchAuth';
import {processResponse} from './processResponse';

export const updateTeamMemberPermissions = async (
  member: ITeamMember | {id: string; permissions: string[]}
): Promise<unknown> => {
  const response = await fetchWithAuth('team/update_member_permissions', {
    method: 'POST',
    body: JSON.stringify(member),
    headers: {'Content-Type': 'application/json'},
  });

  return processResponse(response);
};
