import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {
  DividendRound,
  DividendPayment,
  CreateRoundParams,
  CsvImportResult,
  Company,
  WireInstructions,
} from './types';

const roundsPath = (companyId: number) =>
  `companies/${companyId}/dividend_rounds`;

const extractErrorMessage = async (
  response: Response,
  fallback: string
): Promise<string> => {
  try {
    const body = await response.json();
    return body?.error || body?.message || fallback;
  } catch {
    return fallback;
  }
};

export const getCompanies = async (): Promise<Company[]> => {
  const response = await api.get(ApiTarget.V1, 'companies');
  if (!response?.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Failed to fetch companies')
    );
  }
  const json = await response.json();
  return json.items ?? json;
};

export const getDividendRounds = async (
  companyId: number,
  page = 0,
  pageSize = 25
): Promise<{data: DividendRound[]; page: number; rowsCount: number}> => {
  const response = await api.get(
    ApiTarget.V1,
    `${roundsPath(companyId)}?page=${page + 1}&per_page=${pageSize}`
  );
  if (!response?.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Failed to fetch dividend rounds')
    );
  }
  const json = await response.json();
  const data: DividendRound[] = Array.isArray(json)
    ? json
    : ((json as {items?: DividendRound[]; data?: DividendRound[]}).items ??
      (json as {data?: DividendRound[]}).data ??
      []);

  return {
    data,
    page: Number(response.headers?.get('x-page') || 0) - 1,
    rowsCount: Number(response.headers?.get('x-total') || data.length),
  };
};

export const createDividendRound = async (
  companyId: number,
  params: CreateRoundParams
): Promise<DividendRound> => {
  return api.postJson<DividendRound>(
    ApiTarget.V1,
    roundsPath(companyId),
    params
  );
};

export const getDividendRound = async (
  companyId: number,
  roundId: number
): Promise<DividendRound> => {
  return api.getJson<DividendRound>(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}`
  );
};

export const activateDividendRound = async (
  companyId: number,
  roundId: number
): Promise<DividendRound> => {
  return api.postJson<DividendRound>(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}/activation`,
    {}
  );
};

export const cancelDividendRound = async (
  companyId: number,
  roundId: number
): Promise<DividendRound> => {
  return api.postJson<DividendRound>(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}/cancellation`,
    {}
  );
};

export const getDividendPayments = async (
  companyId: number,
  roundId: number,
  page = 0,
  pageSize = 25
): Promise<{data: DividendPayment[]; page: number; rowsCount: number}> => {
  const response = await api.get(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}/payments?page=${page + 1}&per_page=${pageSize}`
  );
  if (!response?.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Failed to fetch dividend payments')
    );
  }
  const json = await response.json();
  const data: DividendPayment[] = Array.isArray(json)
    ? json
    : ((json as {items?: DividendPayment[]; data?: DividendPayment[]}).items ??
      (json as {data?: DividendPayment[]}).data ??
      []);

  return {
    data,
    page: Number(response.headers?.get('x-page') || 0) - 1,
    rowsCount: Number(response.headers?.get('x-total') || data.length),
  };
};

export const getWireInstructions = async (
  companyId: number,
  roundId: number
): Promise<WireInstructions> => {
  return api.getJson<WireInstructions>(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}/wire_instructions`
  );
};

export const importCsv = async (
  companyId: number,
  roundId: number,
  file: File,
  confirm = false
): Promise<CsvImportResult> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('confirm', String(confirm));

  const response = await api.post(
    ApiTarget.V1,
    `${roundsPath(companyId)}/${roundId}/imports`,
    {body: formData}
  );
  if (!response?.ok) {
    throw new Error(
      await extractErrorMessage(response, 'Failed to import CSV')
    );
  }
  return response.json();
};
