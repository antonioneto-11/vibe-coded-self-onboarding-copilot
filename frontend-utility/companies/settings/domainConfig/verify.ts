import type {CompanyDomain} from 'Types/Company/domains';
import {patchDomainStatus} from 'Utility/companies/settings/domainConfig/requests';

export const handleVerifyStatus = async (
  configuredDomains: CompanyDomain[],
  companyId: number
): Promise<void> => {
  const [configuredDomain] = configuredDomains;
  const configuredDomainId = configuredDomain.id;
  await patchDomainStatus(companyId, configuredDomainId);
};
