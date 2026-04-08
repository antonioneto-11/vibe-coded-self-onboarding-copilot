import type {CompanyDomain, CompanyDomainList} from 'Types/Company/domains';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {SnakeToCamelCaseKeys} from 'Utility/commons/transformKeys';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export const getConfiguredDomains = async (
  companyId: number
): Promise<CompanyDomainList> => {
  const res = await api.getJson(ApiTarget.V1, `companies/${companyId}/domains`);
  return camelizeKeys(res as CompanyDomainList);
};

export const patchDomainStatus = async (
  companyId: number,
  domainId: string
): Promise<Array<CompanyDomain>> => {
  try {
    const res = await api.patchJson<SnakeToCamelCaseKeys<CompanyDomain[]>>(
      ApiTarget.V1,
      `companies/${companyId}/domains/${domainId}/status`
    );

    return camelizeKeys(res);
  } catch (error) {
    console.error('Error patching domain status:', error);
    throw error;
  }
};

export const deleteDomain = async (
  companyId: number,
  domainId: string
): Promise<void> => {
  const response = await api.delete(
    ApiTarget.V1,
    `companies/${companyId}/domains/${domainId}`
  );

  if (!response.ok) {
    const body = await response.json();
    throw new Error(body.error);
  }
};
