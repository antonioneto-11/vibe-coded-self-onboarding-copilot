import type {UserDashboardContext} from 'Catalyst/components/NavCompanySelector';
import api from 'Utility/api';
import {ApiTarget, type Pagination} from 'Types/api';

type FetchUserContexts = (
  userId: number,
  options?: GetUserContextOptions
) => Promise<GetUserContextResponse>;

type GetUserContextOptions = {
  perPage?: number;
  page?: number;
  query?: string;
  contextId?: string;
  contextType?: string;
  shortList?: boolean;
};

export type GetUserContextResponse = {
  contexts: UserDashboardContext[];
  default: UserDashboardContext;
  hasInvestments: boolean;
} & Pagination;

export const getUserContext: FetchUserContexts = async (
  userId: number,
  options = {}
) => {
  const params = new URLSearchParams();
  const {
    perPage,
    page,
    query,
    contextId,
    contextType,
    shortList = false,
  } = options;

  if (perPage) {
    params.set('per_page', perPage.toString());
  }

  if (page) {
    params.set('page', page.toString());
  }

  if (contextId && contextType) {
    params.set('selected_context_id', contextId);
    params.set('selected_context_type', contextType);
  }

  if (query) {
    params.set('query', query.toString());
  }

  if (shortList) {
    params.set('short_list', 'true');
  }

  const response = await api.get(
    ApiTarget.V1,
    `users/${userId}/contexts?${params}`,
    {
      headers: {
        'X-Request-Path': window.location.pathname,
      },
    }
  );

  if (response.ok) {
    const payload = await response.json();

    const pagination = api.extractPagination(response);
    return {
      ...payload,
      ...pagination,
    };
  } else {
    throw new Error('Server Error');
  }
};
