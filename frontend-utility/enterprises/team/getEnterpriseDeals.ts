import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {EnterpriseDealResponse} from 'Types/Enterprise/teams';
import {currentEnterpriseId} from 'Store/enterpriseStore';

export const getEnterpriseDeals = async (): Promise<
  EnterpriseDealResponse[]
> => {
  const response = await internalApi.get(
    `enterprises/${get(currentEnterpriseId)}/settings/deals`,
    {headers: {'Content-Type': 'application/json'}}
  );

  const teamMembers = (await response.json()) as EnterpriseDealResponse[];

  return teamMembers;
};
