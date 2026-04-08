import type {Dividend} from 'Store/engageStore';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alerts} from 'Store/globalStore';
import type {ActiveDeal} from 'Store/engage/issuer/CompanyDealsStore';
import type {Company} from 'Store/engage/issuer/CompanyStore';
import {addSchemeToUrl} from 'Utility/addSchemeToUrl';

export const getDividends = async (companyId: number): Promise<Dividend[]> => {
  try {
    const url = `/companies/${companyId}/portal/dividends`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    const response = await api.get(ApiTarget.V1, url, payload);
    const body = await response.json();

    return body.items;
  } catch (_error) {
    alerts.add('danger', 'Something went wrong loading documents.');
    return [];
  }
};

export const getVisibleInvestLink = (
  activeDeal: ActiveDeal,
  company: Company
): string => {
  if (activeDeal.dealUrl) {
    return activeDeal.dealUrl + '?tnames=engagebutton';
  }

  if (company?.publicInfo?.customInvestUrl) {
    return addSchemeToUrl(company.publicInfo.customInvestUrl);
  }

  return '';
};
