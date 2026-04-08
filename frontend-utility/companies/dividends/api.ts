import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {
  DividendSetupStatus,
  SetupIntentResult,
  ConnectAccountResult,
  AccountLinkResult,
  WireInstructions,
} from './types';

const basePath = (companyId: number) =>
  `companies/${companyId}/financial_account_setup`;

export const getDividendSetupStatus = async (
  companyId: number
): Promise<DividendSetupStatus> => {
  return api.getJson<DividendSetupStatus>(ApiTarget.V1, basePath(companyId));
};

export const createConnectAccount = async (
  companyId: number
): Promise<ConnectAccountResult> => {
  return api.postJson<ConnectAccountResult>(
    ApiTarget.V1,
    `${basePath(companyId)}/connect_account`,
    {}
  );
};

export const createAccountLink = async (
  companyId: number
): Promise<AccountLinkResult> => {
  return api.postJson<AccountLinkResult>(
    ApiTarget.V1,
    `${basePath(companyId)}/account_link`,
    {}
  );
};

export const createDividendSetupIntent = async (
  companyId: number
): Promise<SetupIntentResult> => {
  return api.postJson<SetupIntentResult>(
    ApiTarget.V1,
    `${basePath(companyId)}/setup_intent`,
    {}
  );
};

/** Wire instructions for issuer financial account setup (no dividend round). */
export const getFundingWireInstructions = async (
  companyId: number
): Promise<WireInstructions> => {
  return api.getJson<WireInstructions>(
    ApiTarget.V1,
    `${basePath(companyId)}/wire_instructions`
  );
};

export const disconnectStripe = async (
  companyId: number
): Promise<{disconnected: boolean}> => {
  return api.deleteJson<{disconnected: boolean}>(
    ApiTarget.V1,
    `${basePath(companyId)}/connection`
  );
};
