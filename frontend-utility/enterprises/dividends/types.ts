export type DividendRound = {
  id: number;
  title: string;
  description: string;
  status: DividendRoundStatus;
  currency: string;
  payment_date: string | null;
  total_amount_cents: number;
  company_id: number;
  created_by_id: number | null;
  created_at: string;
  updated_at: string;
  payments_pending: number;
  payments_processing: number;
  payments_posted: number;
  payments_failed: number;
  payments_cancelled: number;
  payments_returned: number;
  payments_offline: number;
};

export type DividendRoundStatus =
  | 'draft'
  | 'active'
  | 'processing'
  | 'completed'
  | 'cancelled';

export type CreateRoundParams = {
  title: string;
  currency: string;
  description?: string;
  payment_date?: string;
};

export type CsvImportResult = {
  id: number;
  status: string;
  total_count: number;
  processed_count: number;
  error_count: number;
  error_details: unknown;
  payments_created: number;
  payments_cancelled: number;
  created_at: string;
  updated_at: string;
};

export type DividendPayment = {
  id: number;
  shareholder_id: number;
  shareholder_name: string;
  amount_cents: number;
  currency: string;
  payment_status: string;
  succeeded_at: string | null;
  number_of_shares: number | null;
  external_shareholder_id: string | null;
  failure_reason: string | null;
  return_code: string | null;
  offline_settlement: DividendOfflineSettlement | null;
  created_at: string;
  updated_at: string;
};

export type DividendOfflineSettlement = {
  id: number;
  offline_reference: string;
  external_payment_id: string | null;
  notes: string | null;
  settled_at: string;
  settled_by_id: number;
  created_at: string;
};

export type Company = {
  id: number;
  name: string;
};

export type {WireInstructions} from 'Utility/dividends/wireInstructions';
