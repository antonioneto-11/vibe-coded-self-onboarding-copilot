import {getContext, setContext} from 'svelte';
import type {Writable} from 'svelte/store';
import {writable} from 'svelte/store';
import type {CompanyDomain} from 'Types/Company/domains';
import {
  CompanyDomainDnsStatus,
  CompanyDomainSslStatus,
} from 'Types/Company/domains';

export enum DomainConfigViewState {
  CONFIGURED_DOMAINS,
  ADD_DOMAIN,
  DNS_RECORD,
}

export type DomainConfigurationContext = {
  companyId: number;
  viewState: Writable<DomainConfigViewState>;
};

type InitDomainConfigurationContextOptions = {
  viewState?: DomainConfigViewState;
};

export const DOMAIN_CONFIG_STATE_CONTEXT_KEY = 'domain-config-context';

/**
 * A function to initialize the context values for the `Domain Configuration` settings tab.
 * This only needs to be called once at the root DomainConfiguration component. All child
 * components should use `getDomainConfigurationContext`
 *
 * The *only* values that need to be set here are values that should be accessible to
 * all views, otherwise props should be preferred
 */
export const initDomainConfigurationContext = (
  companyId: number,
  opts?: InitDomainConfigurationContextOptions
): DomainConfigurationContext => {
  const context: DomainConfigurationContext = {
    companyId,
    viewState: writable(
      opts?.viewState ?? DomainConfigViewState.CONFIGURED_DOMAINS
    ),
  };

  setContext(DOMAIN_CONFIG_STATE_CONTEXT_KEY, context);

  return context;
};

/**
 * Function to get the context values. You should destructure the values
 * such that they can be used independently of each other.
 *
 * @example
 * const {viewState} = getDomainConfigurationContext();
 *
 * const handleOnClick = () => {
 *   $viewState = DomainConfigViewState.ADD_DOMAIN;
 * }
 */
export const getDomainConfigurationContext = (): DomainConfigurationContext => {
  return getContext<DomainConfigurationContext>(
    DOMAIN_CONFIG_STATE_CONTEXT_KEY
  );
};

export const anyPendingDomains = async (
  configuredDomains: CompanyDomain[]
): Promise<boolean> => {
  return configuredDomains.some(domain => {
    return (
      domain.dnsStatus === CompanyDomainDnsStatus.Pending ||
      domain.sslStatus === CompanyDomainSslStatus.Pending
    );
  });
};
