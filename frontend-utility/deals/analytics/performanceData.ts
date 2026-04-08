import type {IServerSideDatasource} from 'ag-grid-community';
import type {
  PerformanceDataFilters,
  PerformanceDataApiParams,
  PerformanceDataApiResponse,
} from './types';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export const createPerformanceDataDatasource = (
  filters: PerformanceDataFilters
): IServerSideDatasource => {
  return {
    getRows: async params => {
      try {
        const response = await fetchPerformanceData({
          ...filters,
        });

        params.success({
          rowData: response,
          rowCount: response.length,
        });
      } catch (error) {
        console.error(
          '[Forecasting Performance Data Datasource] Error:',
          error
        );
        params.fail();
      }
    },
  };
};

export const fetchPerformanceData = async (
  params: PerformanceDataApiParams
): Promise<PerformanceDataApiResponse> => {
  const {dealId, aggregation} = params;

  return await api.getJson<PerformanceDataApiResponse>(
    ApiTarget.V1,
    `deals/${dealId}/forecast/performance_data?aggregation=${aggregation}`
  );
};
