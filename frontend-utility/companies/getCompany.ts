import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {Company} from 'Store/companiesStore';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export const getCompany = async (companyId: number): Promise<Company> => {
  try {
    const company = await api.getJson<Company>(
      ApiTarget.V1,
      `/companies/${companyId}`
    );
    return camelizeKeys(company);
  } catch (_error) {
    return null;
  }
};
