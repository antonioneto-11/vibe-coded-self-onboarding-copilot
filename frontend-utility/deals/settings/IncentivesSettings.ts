import * as yup from 'yup';
import _ from 'lodash';
import {DateTime} from 'luxon';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {mapIncentivePlansResponse} from 'Utility/incentivePlan/mappings';
import {unmaskPercentage} from 'Utility/formatters/mask';
import {IncentiveTierStatus} from 'Types/incentivePlan/incentiveTypes';
import type {
  IncentivePlanData,
  IncentivePlanTierData,
  TimeIncentivePlansPayload,
} from 'Types/incentivePlan/incentiveTypes';

export const getTimeIncentivePlans = async (
  dealId: number | string
): Promise<IncentivePlanData[]> => {
  const whitelistedDomain = document.location.href;

  const payload: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
    },
  };

  const body = await api.getJson<TimeIncentivePlansPayload>(
    ApiTarget.V1,
    `deals/${dealId}/incentive_plans/time`,
    payload
  );

  return mapIncentivePlansResponse(body.items);
};

export const createNewIncentivePlan = (incentivePlans: IncentivePlanData[]) => {
  const lastIncentivePlan = _.findLast(incentivePlans);
  const newTier = createNewIncentiveTier(lastIncentivePlan);
  let humanizedIndex = 1;

  if (lastIncentivePlan) {
    humanizedIndex = lastIncentivePlan.humanized_index + 1;
  }

  return {
    id: null,
    humanized_index: humanizedIndex,
    deal_id: null,
    plan_type: null,
    funded_by_offset: null,
    active_at: '',
    tiers: [newTier],
  };
};

export const createNewIncentiveTier = (
  previousPlan: IncentivePlanData
): IncentivePlanTierData => {
  let humanizedIndex = 0;

  if (previousPlan?.tiers?.length) {
    const lastTier = _.findLast(previousPlan.tiers);
    humanizedIndex = lastTier ? lastTier.humanized_index : 0;
  }

  return {
    id: null,
    humanized_index: humanizedIndex + 1,
    status: IncentiveTierStatus.UPCOMING,
    start_at: '',
    end_at: '',
    created_at: '',
    updated_at: '',
    funded_by: '',
    incentive_percentage: '',
    _delete: false,
  };
};

export const deleteIncentiveTier = (
  currentPlan: IncentivePlanData,
  currentTier: IncentivePlanTierData
): IncentivePlanData => {
  if (currentTier.status !== IncentiveTierStatus.UPCOMING) return currentPlan;

  if (!currentTier.id) {
    _.remove(
      currentPlan.tiers,
      tier => tier.humanized_index === currentTier.humanized_index
    );

    if (currentPlan.tiers.length === 0) {
      currentPlan.active_at = '';
    }

    return currentPlan;
  }

  return {
    ...currentPlan,
    tiers: currentPlan.tiers.map(tier => {
      if (tier.id === currentTier.id) {
        return {
          ...tier,
          _delete: true,
        };
      }

      return tier;
    }),
  };
};

export const allTiersAreValid = (incentivePlan: IncentivePlanData): boolean => {
  if (incentivePlan.tiers.length === 0) return true;

  const objectToValidate = {
    start_at: incentivePlan.active_at,
    tiers: incentivePlan.tiers.map(tier => {
      return {
        discount: tier.incentive_percentage,
        end_at: tier.end_at,
        start_at: tier.start_at,
      };
    }),
  };

  return incentivePlanValidationSchema.isValidSync(objectToValidate);
};

export const incentivePlanValidationSchema = yup.object({
  start_at: yup.string().when('tiers', {
    is: (tiers: IncentivePlanTierData[]) =>
      tiers?.some(
        tier =>
          tier.status !== IncentiveTierStatus.COMPLETE &&
          tier.status !== IncentiveTierStatus.ACTIVE &&
          !tier._delete
      ),
    then: schema => schema.required('Start date is required'),
    otherwise: schema => schema,
  }),
  funded_by_offset: yup
    .mixed()
    .label('Funded by offset')
    .when('funded_by_enabled', {
      is: (enabled: boolean) => enabled,
      then: schema =>
        schema.test(
          'is-in-range',
          '${label} must be between 0 and 30 days',
          value => {
            const num = Number(value);
            return num >= 0 && num <= 30;
          }
        ),
      otherwise: schema => schema,
    }),
  tiers: yup.array().of(
    yup.object({
      discount: yup.string().when('_delete', {
        is: (_delete: string) => _delete === 'true',
        then: schema => schema,
        otherwise: schema =>
          schema.test(
            'is-valid-discount',
            'Discount must be more than 0 and less than 100',
            value => {
              if (!value) return true;
              const percentage = Number(unmaskPercentage(value));
              return percentage > 0 && percentage < 100;
            }
          ),
      }),
      end_at: yup.string().when('_delete', {
        is: (_delete: string) => _delete === 'true',
        then: schema => schema,
        otherwise: schema =>
          schema
            .test(
              'invalid',
              'Must be after the start date',
              (value, testContext) => {
                return value > testContext.parent.start_at;
              }
            )
            .required('End date is required'),
      }),
    })
  ),
});

export const isoDateToString = (date: string): string => {
  const FORMAT = 'MMM dd, yyyy - hh:mm a ZZZZ';

  if (date === '') return '';

  const formattedDate = DateTime.fromISO(date).toFormat(FORMAT);

  if (formattedDate === 'Invalid DateTime') return date;

  return formattedDate;
};
