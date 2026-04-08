import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {currentCompany} from 'Store/companiesStore';
import {get} from 'svelte/store';

type ShareholderLedger = {
  shareholder_ledger_url: string;
  created_at: string;
};

export const fetchUrl = async () => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `companies/${get(currentCompany).id}/shareholder_ledger`
    );
    return response.json() as Promise<ShareholderLedger>;
  } catch {
    return {shareholder_ledger_url: '', created_at: ''};
  }
};

export const openLink = (shareholderLedgerUrl: string): void => {
  if (window && shareholderLedgerUrl)
    window.open(shareholderLedgerUrl, '_blank');
};
