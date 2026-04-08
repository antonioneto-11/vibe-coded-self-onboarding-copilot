import * as yup from 'yup';
import {
  VALID_PASSWORD_REGEX,
  PASSWORD_VALIDATION_MESSAGE,
} from './passwordConstants';

export const passwordValidationSchema = yup.object().shape({
  currentPassword: yup
    .string()
    .label('Current Password')
    .min(10, 'Current Password needs to be at least 10 characters.'),
  password: yup
    .string()
    .test('valid', PASSWORD_VALIDATION_MESSAGE, (value: string) =>
      VALID_PASSWORD_REGEX.test(value)
    )
    .max(64),
  confirmPassword: yup
    .string()
    .label('Confirm Password')
    .oneOf([yup.ref('password'), null], "Uh oh! Your passwords don't match.")
    .required(),
});
