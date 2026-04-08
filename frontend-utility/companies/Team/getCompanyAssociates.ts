import type {Associate} from 'Store/companiesStore';
import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {getCompanyIdFromUrl} from 'Utility/url';

export const getCompanyAssociates = async (): Promise<Associate[]> => {
  try {
    const companyId = getCompanyIdFromUrl();
    const url: URL = new URL(
      `companies/${companyId}/load_company_associates`,
      originURL
    );
    const response = await fetchWithAuth(url.toString(), {
      method: 'GET',
      headers: {'content-type': 'application/json'},
    });

    return await response.json();
  } catch (error) {
    return error;
  }
};
