import {originURL, fetchWithAuth} from 'Utility/fetchAuth';
import {getCompanyIdFromUrl} from 'Utility/url';
import type {Portal} from 'Store/companiesStore';

export const getCompanyPortals = async (
  nonRegCf = false
): Promise<Portal[]> => {
  try {
    const companyId = getCompanyIdFromUrl();
    const url: URL = new URL(
      `/companies/${companyId}/load_company_portals?non_regcf_deals=${nonRegCf}`,
      originURL
    );

    const response = await fetchWithAuth(url.toString(), {
      method: 'GET',
      headers: {'content-type': 'application/json'},
    });

    const portalsData = await response.json();
    return portalsData.map((portal: Portal) => ({
      id: portal.id,
      title: portal.title,
      securityType: portal.securityType,
      currency: portal.currency,
      state: portal.state,
      pricePerSecurity: portal.pricePerSecurity,
      raiseType: portal.raiseType,
      totalInvestors: portal.totalInvestors,
      isUserFacilitator: portal.isUserFacilitator,
    }));
  } catch (error) {
    return error;
  }
};
