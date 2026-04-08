import * as yup from 'yup';
import {
  isValidDate,
  isValidDateRange,
  isFundedByAfterOrEqualEndDate,
} from 'Utility/validations/validators/incentiveTierSchemasValidator';

export const timeTierValidationSchema = yup.object().shape(
  {
    name: yup.string().required('Tier name is required'),
    tierRange: yup
      .string()
      .required('Date range is required')
      .test(
        'valid-date-range-format',
        'Please enter a valid date range',
        isValidDateRange
      ),
    fundedBy: yup
      .string()
      .required('Funding deadline is required')
      .test('valid-date-format', 'Please enter a valid date', isValidDate)
      .test(
        'funded-by-after-end-date',
        'Funding deadline must be on or after the end date of the tier',
        isFundedByAfterOrEqualEndDate
      ),
    discountPercentage: yup
      .number()
      .min(1, 'Discount must be at least 1%')
      .max(500, 'Discount must be less than 500%')
      .when('merchandiseList', {
        is: merchandiseList => !merchandiseList || merchandiseList === '',
        then: schema =>
          schema.required(
            'Either discount or merchandise offer must be provided'
          ),
        otherwise: schema => schema.optional(),
      }),

    merchandiseList: yup
      .string()
      .test(
        'is-valid-merchandise',
        "Your merchandise description is a bit short! Please make sure it's longer than 2 characters.",
        value => value === null || value === undefined || value.length > 2
      )
      .when('discountPercentage', {
        is: discountPercentage =>
          !discountPercentage || discountPercentage === 0,
        then: schema =>
          schema.required('Either discount or merchandise must be provided'),
        otherwise: schema => schema.optional(),
      }),
  },
  [['discountPercentage', 'merchandiseList']]
);
