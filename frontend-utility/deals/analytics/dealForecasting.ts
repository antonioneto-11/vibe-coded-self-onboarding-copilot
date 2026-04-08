import type {ColDef, ColGroupDef, ICellRendererParams} from 'ag-grid-community';
import {DateTime} from 'luxon';
import {alertStore} from 'Store/LocalAlertStore';
import {ApiTarget} from 'Types/api';
import type {
  DealForecastingRecommendedValues,
  ForecastingData,
  ForecastingEvent,
  ForecastingFormDataAPI,
  ForecastingFormInputs,
} from 'Types/deals/analytics/dealForecasting';
import {DealForecastingMasks} from 'Types/deals/analytics/dealForecasting';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import {
  investmentAmountCellRenderer,
  numericCellRenderer,
  percentageCellRenderer,
} from 'Utility/cpt/metricCellRenderers';
import {dollarMask, percentageMask} from 'Utility/formatters/mask';
import {getDealIdFromUrl} from 'Utility/url';
import type {MetricColumnGroupConfig, PerformanceDataFilters} from './types';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
import PeriodCell from 'Catalyst/components/Table/CellComponents/PeriodCell/PeriodCell.svelte';
import * as yup from 'yup';
import {getDeltaCellStyle} from './performanceDataBenchmarking';

/**
 * Creates a column group definition for a performance metric with Actual, Forecast, and Delta columns.
 * This factory function reduces code duplication across the 7 metric groups.
 */
const createMetricColumnGroup = (
  config: MetricColumnGroupConfig
): ColGroupDef => {
  const {headerName, metricKey, type} = config;
  const cellRenderer =
    type === 'currency' ? investmentAmountCellRenderer : numericCellRenderer;

  return {
    headerName,
    children: [
      {
        field: `actual_${metricKey}`,
        headerName: 'Actual',
        cellRendererSelector: cellRenderer,
        type: 'rightAligned',
      },
      {
        field: `forecast_${metricKey}`,
        headerName: 'Forecast',
        cellRendererSelector: cellRenderer,
        type: 'rightAligned',
      },
      {
        field: `delta_${metricKey}`,
        headerName: 'Δ',
        cellRendererSelector: percentageCellRenderer,
        cellStyle: params => getDeltaCellStyle(params.value),
        type: 'rightAligned',
      },
    ],
  };
};

export const recommendedValueMasks = {
  costPerPageView: DealForecastingMasks.DOLLAR,
  avgTofuAmount: DealForecastingMasks.DOLLAR,
  avgFundedAmount: DealForecastingMasks.DOLLAR,
  startPercentage: DealForecastingMasks.PERCENTAGE,
  tofuPercentage: DealForecastingMasks.PERCENTAGE,
  fundedPercentage: DealForecastingMasks.PERCENTAGE,
};

export const getDealForecastingData = async (): Promise<ForecastingData[]> => {
  try {
    return await api.getJson<ForecastingData[]>(
      ApiTarget.V1,
      `deals/${getDealIdFromUrl()}/forecast`
    );
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'There was an error fetching forecast data. Please try again.',
    });

    throw error;
  }
};

const toPrecision = (value: number, precision = 4) => {
  return parseFloat(value.toPrecision(precision));
};

const transformFormDataForAPI = (
  formDataForAPI: ForecastingFormDataAPI
): ForecastingFormDataAPI => {
  const apiFormData = {...formDataForAPI};

  // Convert percentage values back to decimals for API
  apiFormData.start_percentage = toPrecision(
    formDataForAPI.start_percentage / 100
  );
  apiFormData.tofu_percentage = toPrecision(
    formDataForAPI.tofu_percentage / 100
  );
  apiFormData.funded_percentage = toPrecision(
    formDataForAPI.funded_percentage / 100
  );
  apiFormData.partnership_budget_percentage = toPrecision(
    formDataForAPI.partnership_budget_percentage / 100
  );

  apiFormData.events = formDataForAPI.events.map(eventWithAmount => {
    const event = {
      ...(eventWithAmount as unknown as ForecastingEvent),
    } as Record<string, unknown>;
    delete event['amount_usd'];
    // Convert event percentage back to decimal for API
    (
      event as {percentage_of_total_events_budget: number}
    ).percentage_of_total_events_budget = toPrecision(
      eventWithAmount.percentage_of_total_events_budget / 100
    );
    return event as unknown as ForecastingEvent;
  }) as ForecastingFormDataAPI['events'];

  return apiFormData;
};

export const submitDealForecast = async (
  mode: 'sandbox' | 'commit',
  formDataForAPI: ForecastingFormDataAPI
): Promise<string> => {
  try {
    const dealIdRaw = getDealIdFromUrl();
    const dealId = Number.parseInt(dealIdRaw);
    if (!dealId) {
      throw new Error(
        `Unable to determine deal ID from URL. Value received: "${dealIdRaw}"`
      );
    }

    const apiFormData = transformFormDataForAPI(formDataForAPI);

    const payload = {
      mode,
      form_data: apiFormData,
    };

    const response = await api.postJson<{input_id: string}>(
      ApiTarget.V1,
      `deals/${dealId}/forecast`,
      payload
    );
    alertStore.setAlert({
      type: 'success',
      message: 'Changes saved successfully.',
    });

    return response.input_id;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'There was an error saving changes. Please try again.',
    });

    throw error;
  }
};

export const getForecastStatus = async (
  inputId: string,
  mode: 'sandbox' | 'commit'
): Promise<string> => {
  try {
    const dealIdRaw = getDealIdFromUrl();
    const dealId = Number.parseInt(dealIdRaw);
    if (!dealId) {
      throw new Error(
        `Unable to determine deal ID from URL. Value received: "${dealIdRaw}"`
      );
    }

    const params = new URLSearchParams({
      input_id: inputId,
      mode: mode,
    });

    const response = await api.getJson<{status: string}>(
      ApiTarget.V1,
      `deals/${dealId}/forecast/status?${params.toString()}`
    );

    return response.status;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: 'There was an error fetching forecast status. Please try again.',
    });

    throw error;
  }
};

/**
 * Polls the forecast status at regular intervals.
 *
 * @returns A promise that:
 *  - Resolves with 'completed' when the forecast processing is done
 *  - Resolves with 'cancelled' when cancel() is called
 *  - Rejects with an Error when polling times out after 6 attempts
 *  - Rejects with an Error for unexpected status values
 */
export const pollForecastStatus = (
  inputId: string,
  mode: 'sandbox' | 'commit'
): {
  promise: Promise<'completed' | 'cancelled'>;
  cancel: () => void;
} => {
  const POLL_INTERVAL = 10000;
  const MAX_ATTEMPTS = 6;
  let attemptCount = 0;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let isCancelled = false;

  let resolveFn: ((value: 'completed' | 'cancelled') => void) | null = null;

  const promise = new Promise<'completed' | 'cancelled'>((resolve, reject) => {
    resolveFn = resolve;

    const poll = async () => {
      try {
        if (isCancelled) {
          resolve('cancelled');
          return;
        }

        attemptCount++;
        const status = await getForecastStatus(inputId, mode);

        if (isCancelled) {
          resolve('cancelled');
          return;
        }

        if (status === 'completed') {
          resolve('completed');
          return;
        }

        if (status === 'running') {
          if (attemptCount >= MAX_ATTEMPTS) {
            alertStore.setAlert({
              type: 'danger',
              message:
                'Forecast processing is taking longer than expected. Please try again or contact support.',
            });
            reject(new Error('Forecast polling timeout after 6 attempts'));
            return;
          }

          timeoutId = setTimeout(poll, POLL_INTERVAL);
        } else {
          alertStore.setAlert({
            type: 'danger',
            message: `Unexpected forecast status: ${status}. Please try again.`,
          });
          reject(new Error(`Unexpected status: ${status}`));
        }
      } catch (error) {
        if (!isCancelled) {
          reject(error);
        }
      }
    };

    poll();
  });

  const cancel = () => {
    isCancelled = true;
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }

    if (resolveFn) {
      resolveFn('cancelled');
    }
  };

  return {promise, cancel};
};

export const getCurrentFormData = (
  inputValues: ForecastingFormInputs
): ForecastingFormDataAPI => {
  return {
    campaign_duration: {
      start_date: inputValues.campaignDuration.startDate,
      end_date: inputValues.campaignDuration.endDate,
    },
    cost_per_page_view_usd: parseFloat(inputValues.costPerPageViewUsd) || 0,
    start_percentage: parseFloat(inputValues.startPercentage) || 0,
    tofu_percentage: parseFloat(inputValues.tofuPercentage) || 0,
    funded_percentage: parseFloat(inputValues.fundedPercentage) || 0,
    avg_tofu_amount_usd: parseFloat(inputValues.avgTofuAmountUsd) || 0,
    avg_funded_amount_usd: parseFloat(inputValues.avgFundedAmountUsd) || 0,
    total_budget_usd: parseFloat(inputValues.totalBudgetUsd) || 0,
    partnership_budget_percentage:
      parseFloat(inputValues.partnershipBudgetPercentage) || 0,
    target_raise_usd: parseFloat(inputValues.targetRaiseUsd) || 0,
    events: inputValues.events.map(event => ({
      name: event.name,
      start_date: event.startDate,
      end_date: event.endDate,
      percentage_of_total_events_budget: parseFloat(
        event.percentageOfTotalEventsBudget
      ),
    })),
  };
};

export const getRecommendedValues =
  async (): Promise<DealForecastingRecommendedValues> => {
    try {
      const dealId = getDealIdFromUrl();
      const response = (await api.getJson(
        ApiTarget.V1,
        `deals/${dealId}/forecast/recommended`
      )) as DealForecastingRecommendedValues;

      return camelizeKeys(response);
    } catch (error) {
      alertStore.setAlert({
        type: 'danger',
        message:
          'There was an error fetching recommended values. Please try again.',
      });

      throw error;
    }
  };

export const formattedRecommendedValue = (value: number, mask: string) => {
  if (mask === DealForecastingMasks.DOLLAR) {
    return dollarMask(value.toFixed(2));
  }
  if (mask === DealForecastingMasks.PERCENTAGE) {
    return percentageMask((value * 100).toPrecision(4));
  }

  return value;
};

const parseToNumber = (value: unknown): number => {
  if (value === '' || value === null || value === undefined) return 0;
  if (typeof value === 'number') return value;
  return parseFloat(value as string);
};

const percentageBetween0And100Message = '${path} must be between 0% and 100%';
const positiveNumberMessage = '${path} must be a positive number';

export const createEventSchema = (
  otherEvents: {totalBudget: number; names: string[]},
  campaignDurationStartDate: string,
  campaignDurationEndDate: string
) =>
  yup.object({
    name: yup
      .string()
      .required('Name is required')
      .test('unique-name', 'Name must be unique', v => {
        return !otherEvents.names.includes(v.toLowerCase().trim());
      }),
    percentageOfTotalEventsBudget: yup
      .string()
      .label('Event budget')
      .required('Event budget is required')
      .test('range', percentageBetween0And100Message, v => {
        const n = parseToNumber(v);
        return n >= 0 && n <= 100;
      })
      .test('lte-total-budget', 'Total budget can’t exceed 100%', v => {
        const n = parseToNumber(v);
        return n + otherEvents.totalBudget <= 100;
      }),
    startDate: yup
      .string()
      .required('Start date is required')
      .test(
        'within-campaign-duration',
        'Start date must be within campaign duration',
        v => {
          const n = DateTime.fromISO(v);
          return (
            n >= DateTime.fromISO(campaignDurationStartDate) &&
            n <= DateTime.fromISO(campaignDurationEndDate)
          );
        }
      ),
    endDate: yup
      .string()
      .required('End date is required')
      .test(
        'within-campaign-duration',
        'End date must be within campaign duration',
        v => {
          const n = DateTime.fromISO(v);
          return (
            n >= DateTime.fromISO(campaignDurationStartDate) &&
            n <= DateTime.fromISO(campaignDurationEndDate)
          );
        }
      )
      .test(
        'end-on-or-after-start',
        'End date must be on or after the event start date',
        function (v) {
          const {startDate} = this.parent;
          if (!startDate) return true;
          const n = DateTime.fromISO(v);
          return n >= DateTime.fromISO(startDate);
        }
      ),
  });

export const createDealForecastingSchema = () =>
  yup
    .object({
      campaignDuration: yup
        .object({
          startDate: yup.string().required('Start date is required'),
          endDate: yup
            .string()
            .required('End date is required')
            .test(
              'end-on-or-after-start',
              'End date must be on or after start date',
              function (end) {
                const {startDate} = this.parent;
                if (!startDate || !end) return true;
                return (
                  DateTime.fromISO(end).isValid &&
                  DateTime.fromISO(startDate).isValid &&
                  DateTime.fromISO(end) >= DateTime.fromISO(startDate)
                );
              }
            ),
        })
        .required(),
      costPerPageViewUsd: yup
        .string()
        .label('Cost per page view')
        .required()
        .test('gt-zero', positiveNumberMessage, v => parseToNumber(v) > 0),
      startPercentage: yup
        .string()
        .label('Start percentage')
        .required()
        .test('range', percentageBetween0And100Message, v => {
          const n = parseToNumber(v);
          return n >= 0 && n <= 100;
        }),
      tofuPercentage: yup
        .string()
        .label('TOFU percentage')
        .required()
        .test('range', percentageBetween0And100Message, v => {
          const n = parseToNumber(v);
          return n >= 0 && n <= 100;
        }),
      fundedPercentage: yup
        .string()
        .label('Funded percentage')
        .required()
        .test('range', percentageBetween0And100Message, v => {
          const n = parseToNumber(v);
          return n >= 0 && n <= 100;
        }),
      avgTofuAmountUsd: yup
        .string()
        .label('Avg. TOFU amount')
        .required()
        .test('gt-zero', positiveNumberMessage, v => parseToNumber(v) > 0),
      avgFundedAmountUsd: yup
        .string()
        .label('Avg. funded amount')
        .required()
        .test('gt-zero', positiveNumberMessage, v => parseToNumber(v) > 0),
      totalBudgetUsd: yup
        .string()
        .label('Total budget')
        .required()
        .test('gt-zero', positiveNumberMessage, v => parseToNumber(v) > 0),
      partnershipBudgetPercentage: yup
        .string()
        .label('Partnership budget percentage')
        .required()
        .test('range', percentageBetween0And100Message, v => {
          const n = parseToNumber(v);
          return n >= 0 && n <= 100;
        }),
      targetRaiseUsd: yup
        .string()
        .label('Target raise')
        .required()
        .test('gt-zero', positiveNumberMessage, v => parseToNumber(v) > 0),
    })
    .required();

/**
 * Period cell renderer that formats dates based on aggregation type.
 * Uses a Svelte component with cellRendererSelector pattern.
 */
export const periodCellRenderer = (
  aggregation: PerformanceDataFilters['aggregation']
) => {
  return (params: ICellRendererParams) => {
    return buildCellRendererSelector(params, PeriodCell, {
      period: params.data?.period,
      periodEnd: params.data?.period_end,
      aggregation,
      align: 'left',
    });
  };
};

/**
 * Configuration for all performance data metric column groups.
 * Each entry defines a metric with its display name, data key, and value type.
 */
const PERFORMANCE_METRIC_CONFIGS: MetricColumnGroupConfig[] = [
  {headerName: 'Spend', metricKey: 'spend', type: 'currency'},
  {headerName: 'Traffic', metricKey: 'traffic', type: 'numeric'},
  {headerName: 'Starts', metricKey: 'starts', type: 'numeric'},
  {headerName: 'TOFU', metricKey: 'tofu', type: 'numeric'},
  {headerName: 'TOFU $', metricKey: 'tofu_amount', type: 'currency'},
  {headerName: 'Funded', metricKey: 'funded', type: 'numeric'},
  {headerName: 'Funded $', metricKey: 'funded_amount', type: 'currency'},
];

// Performance Data column definitions
export const performanceDataColumnDefs = (
  aggregation: PerformanceDataFilters['aggregation']
): Array<ColDef | ColGroupDef> => [
  {
    field: 'period',
    headerName: 'Date/Period',
    type: 'leftAligned',
    minWidth: 180,
    cellRendererSelector: periodCellRenderer(aggregation),
  },
  ...PERFORMANCE_METRIC_CONFIGS.map(createMetricColumnGroup),
];
