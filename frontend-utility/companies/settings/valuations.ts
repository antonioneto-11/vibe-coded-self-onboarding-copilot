import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {CompanyValuation} from 'Store/companies/settings/valuationsStore';

export const getValuations = async (
  companyId: number
): Promise<CompanyValuation[]> => {
  const response = await api.get(
    ApiTarget.V1,
    `companies/${companyId}/settings/valuations`,
    {
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch valuations');
  }

  return (await response.json()) as CompanyValuation[];
};

export const createValuation = async (
  companyId: number,
  valuation: Omit<CompanyValuation, 'id' | 'created_at' | 'updated_at'>
): Promise<CompanyValuation> => {
  const response = await api.post(
    ApiTarget.V1,
    `companies/${companyId}/settings/valuations`,
    {
      method: 'POST',
      body: JSON.stringify({
        title: valuation.title,
        valuation_date: valuation.valuation_date,
        valuation_amount: valuation.valuation_amount,
        currency: valuation.currency || 'USD',
        notes: valuation.notes,
      }),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to create valuation');
  }

  return (await response.json()) as CompanyValuation;
};

export const updateValuation = async (
  companyId: number,
  valuationId: number,
  updates: Partial<Omit<CompanyValuation, 'id' | 'created_at' | 'updated_at'>>
): Promise<CompanyValuation> => {
  const response = await api.put(
    ApiTarget.V1,
    `companies/${companyId}/settings/valuations/${valuationId}`,
    {
      method: 'PUT',
      body: JSON.stringify(updates),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to update valuation');
  }

  return (await response.json()) as CompanyValuation;
};

export const deleteValuation = async (
  companyId: number,
  valuationId: number
): Promise<void> => {
  const response = await api.delete(
    ApiTarget.V1,
    `companies/${companyId}/settings/valuations/${valuationId}`,
    {
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    throw new Error('Failed to delete valuation');
  }
};
