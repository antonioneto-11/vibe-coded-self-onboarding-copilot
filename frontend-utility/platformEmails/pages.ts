import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {Page} from 'Types/pages/pagesTypes';

export const loadPage = async (kind: string, dealId: number): Promise<Page> => {
  const response = await api.get(
    ApiTarget.V1,
    `deals/${dealId}/platform_emails/${kind}/page`
  );

  if (response.ok) {
    const pageResponse: Page = camelizeKeys(await response.json());
    return pageResponse;
  } else if (response.status === 404) {
    return null;
  } else {
    throw new Error('Failed to load json content');
  }
};
