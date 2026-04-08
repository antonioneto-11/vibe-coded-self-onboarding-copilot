import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {
  EnterpriseTeamMemberResponse,
  PaginatedTeamMemberResponse,
} from 'Types/Enterprise/teams';
import {currentEnterpriseId} from 'Store/enterpriseStore';
import {alerts} from 'Store/globalStore';

let abortController = new AbortController();

export const getTeamMembers = async (
  page = 0,
  pageSize = 20
): Promise<PaginatedTeamMemberResponse> => {
  abortController.abort();
  abortController = new AbortController();

  try {
    const response = await internalApi.get(
      `enterprises/${get(currentEnterpriseId)}/settings/team?page=${
        page + 1
      }&per_page=${pageSize}`,
      {
        headers: {'Content-Type': 'application/json'},
        signal: abortController.signal,
      }
    );

    const data = (await response.json()) as EnterpriseTeamMemberResponse[];

    return {
      data,
      page: Number(response.headers?.get('x-page') || 0) - 1,
      rowsCount: Number(response.headers?.get('x-total') || 0),
    };
  } catch (error) {
    alerts.add('danger', error.message, true, true);

    throw error;
  }
};
