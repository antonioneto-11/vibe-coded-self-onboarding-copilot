import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {CompanyFeatureFlags} from 'Types/companies/companyFeatureFlags';

export const fetchCompanyFeatureFlags = async (
  companyId: number
): Promise<CompanyFeatureFlags> => {
  return await api.getJson(
    ApiTarget.V1,
    `companies/${companyId}/feature_flags`
  );
};
