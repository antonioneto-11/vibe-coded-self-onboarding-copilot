import * as yup from 'yup';
import {isValidDateISO} from 'Utility/validations/validators/incentiveTierSchemasValidator';

export const consumableCodesValidationSchema = yup.object().shape({
  name: yup.string().required('Tier name is required'),
  freeShares: yup
    .number()
    .required('Number of free shares is required')
    .positive('Must be a positive number'),
  codePostfix: yup
    .string()
    .label('Consumable code')
    .required('Consumable code is required'),
  loyaltyType: yup.string().required('Loyalty selection is required'),
  codeActiveAt: yup
    .string()
    .required('Date is required')
    .test('valid-date-format', 'Please enter a valid date', isValidDateISO),
  maxUsage: yup
    .number()
    .required('Max usage is required')
    .positive('Must be a positive number'),
  merchandiseList: yup
    .string()
    .test(
      'is-valid-merchandise',
      "Your merchandise description is a bit short! Please make sure it's longer than 2 characters.",
      value => value === null || value === undefined || value.length > 2
    ),
});
