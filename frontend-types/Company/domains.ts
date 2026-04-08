export enum CompanyDomainDnsStatus {
  Pending = 'pending',
  Active = 'active',
}

export enum CompanyDomainSslStatus {
  Pending = 'pending',
  Active = 'active',
}

export type CompanyDomain = {
  id: string;
  externalUid: string;
  dnsStatus: CompanyDomainDnsStatus;
  domain: string;
  sslStatus: CompanyDomainSslStatus;
  subdomain: string;
};

export type CompanyDomainList = {
  defaultDomain: string;
  configuredDomains: Array<CompanyDomain>;
};
