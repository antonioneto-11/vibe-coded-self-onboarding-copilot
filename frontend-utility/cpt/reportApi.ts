import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import type {CptReportResponse} from 'Utility/campaignPerformanceTracker';
import type {ReportingFilterConfig} from 'Utility/cpt/reportingDatasource';

export type CreateReportPayload = {
  name: string;
  description?: string;
  icon?: string;
  global: boolean;
  filter_config: {
    mandatory: {
      issuer_id: number | null;
      date: {preset?: string; start_date?: string; end_date?: string} | null;
    };
    filter_groups: ReportingFilterConfig['filter_groups'];
    group_connector: string;
  };
  aggregation_config: {
    dimension: string | null;
    columns: string[];
  };
  column_config: {
    columns: string[];
  } | null;
  sort_config: {
    sort_field?: string;
    sort_order?: string;
  } | null;
};

export const createReport = async (
  dealId: string,
  payload: CreateReportPayload
): Promise<CptReportResponse> => {
  const url = `deals/${dealId}/marketing/cpt/reports`;
  return api.postJson<CptReportResponse>(ApiTarget.V1, url, payload);
};
