import * as yup from 'yup';

export const volumeTierValidationSchema = yup.object().shape({
  name: yup.string().required('Tier name is required'),
  minimumAmount: yup
    .string()
    .required('Minimum amount is required')
    .test('is-positive', 'Must be greater than 0', value => {
      const transformedValue = value.replace(/[$,]/g, '');
      return (
        !isNaN(parseFloat(transformedValue)) && parseFloat(transformedValue) > 0
      );
    }),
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
    ),
});
