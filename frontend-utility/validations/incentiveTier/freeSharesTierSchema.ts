import * as yup from 'yup';

export const freeSharesValidationSchema = yup.object().shape({
  name: yup.string().required('Tier name is required'),
  freeShares: yup
    .number()
    .required('Number of free shares is required')
    .positive('Must be a positive number'),
  radioFreeShares: yup.string().required('Loyalty selection is required'),
});
