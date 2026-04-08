import * as yup from 'yup';
import {isValidPhoneNumber} from 'libphonenumber-js/max';
import {isCountryBlocked} from 'Utility/checkoutFlow/contactInformation/regionBlocks';
import {validateTIN} from 'Utility/commons/validateTIN';
import type {ValidationSchema} from 'Utility/validations/types';
import {validateLegalAge} from 'Utility/commons/validateLegalAge';
import {dateMaskPlaceholder} from 'Utility/commons/dateField';
import {
  addTinToSchema,
  validSupportedTinCountry,
} from 'Utility/checkoutFlow/contactInformation/tinMask';
import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';

const POSTAL_CODE_RULE = 'required|postalCode|label:[Zip/Postal code]';

const addPostalCodeIfRequired = (
  schema: ValidationSchema,
  countryCode: string,
  fieldKey = 'postalCode'
): ValidationSchema => ({
  ...schema,
  ...(countryRequiresPostalCode(countryCode) && {[fieldKey]: POSTAL_CODE_RULE}),
});

const addressLocationSchema = {
  addressLine1: yup.string().label('Address line 1').required(),
  city: yup.string().label('City').required(),
  countryCode: yup
    .string()
    .test(
      'invalid',
      countryCode => isCountryBlocked(countryCode.value).reason?.userMessage,
      (countryCode: string) => !isCountryBlocked(countryCode).blocked
    )
    .label('Country')
    .required(),
  regionCode: yup.string().label('State/province').required(),
  postalCode: yup
    .string()
    .label('Zip/Postal code')
    .when('countryCode', {
      is: (countryCode: string) => countryRequiresPostalCode(countryCode),
      then: schema => schema.required(),
      otherwise: schema => schema,
    }),
};

export const entityMemberSchema = yup.object({
  firstName: yup.string().label('First name').required(),
  lastName: yup.string().label('Last name').required(),
  tin: yup
    .string()
    .label('Tax ID')
    .when('validate-tin', {
      is: (validate: string) => {
        return validate === 'false';
      },
      then: schema =>
        schema.test(() => {
          return true;
        }),
      otherwise: schema =>
        schema.when('countryCode', {
          is: (code: string) => !validSupportedTinCountry(code),
          then: schema => schema,
          otherwise: schema =>
            schema
              .test(
                'invalid',
                'Please enter a valid ${label}',
                (value, testContext) => {
                  return validateTIN(value, testContext.parent.countryCode);
                }
              )
              .required(),
        }),
    }),

  phoneNumber: yup
    .string()
    .test('invalid', 'Phone number must be a valid phone.', phone => {
      return isValidPhoneNumber(phone, 'US');
    })
    .label('Phone number')
    .required(),
  dateOfBirth: yup
    .string()
    .label('Date of birth')
    .test('illegal-age', 'You must be 18 or older.', date => {
      return validateLegalAge(date);
    })
    .test(
      'placeholder',
      '${label} is a required field',
      date => date !== dateMaskPlaceholder
    )
    .required(),
  ...addressLocationSchema,
});

export const signingOfficerValidationSchema = entityMemberSchema.shape({
  title: yup.string().label('Title or position').required(),
});

export const corporationValidationSchema = yup.object({
  corporation: yup.object({
    name: yup.string().label('Corporation name').required(),
    ein: yup
      .string()
      .label('EIN')
      .test('invalid', 'Please enter a valid ${label}', (value, context) => {
        const countryCode = context.parent.countryCode || 'US';
        return validateTIN(value, countryCode);
      })
      .max(200)
      .required(),
    phoneNumber: yup
      .string()
      .label('Phone number')
      .test(
        'invalid',
        'Phone number must be a valid phone',
        (phone, context) => {
          const countryCode = context.parent.countryCode || 'US';
          return isValidPhoneNumber(phone, countryCode);
        }
      )
      .required(),
    ...addressLocationSchema,
  }),
});

export const trustValidationSchema = yup.object({
  trust: yup.object({
    name: yup.string().label('Trust name').required(),
    phoneNumber: yup
      .string()
      .label('Phone number')
      .test(
        'invalid',
        'Phone number must be a valid phone',
        (phone, context) => {
          const countryCode = context.parent.countryCode || 'US';
          return isValidPhoneNumber(phone, countryCode);
        }
      )
      .required(),
    date: yup
      .string()
      .label('Trust date')
      .test(
        'placeholder',
        '${label} is a required field',
        date => date !== dateMaskPlaceholder
      )
      .required(),
    ...addressLocationSchema,
  }),
});

export const managedValidationSchema = yup.object({
  provider: yup.object({
    firstName: yup.string().label('Name').required(),
    emailAlternate: yup.string().email().label('Email').required(),
    accountNumber: yup.string().label('IRA Account number').required(),
    tin: yup
      .string()
      .label('IRA Employer Identification Number')
      .when('validate-tin', {
        is: (validate: string) => {
          return validate === 'false';
        },
        then: schema =>
          schema.test(() => {
            return true;
          }),
        otherwise: schema =>
          schema.when('countryCode', {
            is: (code: string) => !validSupportedTinCountry(code),
            then: schema => schema,
            otherwise: schema =>
              schema
                .test(
                  'invalid',
                  'Please enter a valid ${label}',
                  (value, testContext) => {
                    return validateTIN(value, testContext.parent.countryCode);
                  }
                )
                .max(200)
                .required(),
          }),
      }),
    confirmation: yup.boolean().oneOf([true]),
    ...addressLocationSchema,
  }),
});

export const managedProviderDetailsSchema = yup.object({
  details: yup.string().label('Provider').required(),
});

export const individualValidationSchema = (
  countryCode = 'US'
): ValidationSchema =>
  addPostalCodeIfRequired(
    {
      firstName: 'required|label:[First name]',
      lastName: 'required|label:[Last name]',
      addressLine1: 'required|label:[Address line 1]',
      city: 'required|label:[City]',
      country: 'required|label:[Country]',
      dateOfBirth: 'requiredDOB|legalAge|label: [Date of birth]',
      tin: 'required|tin|label:[TIN]|message:[Valid TIN required]',
      phoneNumber: 'required|tel|label:[Phone number]',
      email: 'required|email|label:[Email]',
      region: 'required|label:[State/Province]',
    },
    countryCode
  );

export const primaryJointValidationSchema = (
  countryCode = 'US'
): ValidationSchema => {
  return individualValidationSchema(countryCode);
};

export const secondaryJointValidationSchema = (
  countryCode = 'US'
): ValidationSchema =>
  addPostalCodeIfRequired(
    {
      type: 'required|label:[Holding Type]',
      firstName: 'required|label:[First name]',
      lastName: 'required|label:[Last name]',
      addressLine1: 'required|label:[Address line 1]',
      city: 'required|label:[City]',
      country: 'required|label:[Country]',
      dateOfBirth: 'requiredDOB|legalAge|label:[Date of birth]',
      tin: 'required|tin|label:[TIN]|message:[Valid TIN required]',
    },
    countryCode
  );

export const secondaryJointValidationOCISchema = (
  countryCode = 'US'
): ValidationSchema =>
  addPostalCodeIfRequired(
    {
      firstNameSecondary: 'required|label:[First name]',
      lastNameSecondary: 'required|label:[Last name]',
      addressLine1Secondary: 'required|label:[Address line 1]',
      citySecondary: 'required|label:[City]',
      countrySecondary: 'required|label:[Country]',
      dateOfBirthSecondary: 'requiredDOB|legalAge|label:[Date of birth]',
      tinSecondary: 'required|tin|label:[TIN]|message:[Valid TIN required]',
      regionSecondary: 'required|label:[State/Province]',
    },
    countryCode,
    'postalCodeSecondary'
  );

export const secondaryJointTAValidationSchema = yup.object({
  jointHolder: yup.object({
    firstName: yup.string().label('First name').required(),
    lastName: yup.string().label('Last name').required(),
    tin: yup
      .string()
      .label('TIN')
      .when('countryCode', {
        is: (code: string) => !validSupportedTinCountry(code),
        then: schema => schema,
        otherwise: schema =>
          schema
            .test(
              'invalid',
              'Please enter a valid ${label}',
              (value, testContext) => {
                return validateTIN(value, testContext.parent.countryCode);
              }
            )
            .required(),
      }),
    dateOfBirth: yup
      .string()
      .label('Date of birth')
      .test('illegal-age', 'You must be 18 or older.', date => {
        return validateLegalAge(date);
      })
      .test(
        'placeholder',
        '${label} is a required field',
        date => date !== dateMaskPlaceholder
      )
      .required(),
    ...addressLocationSchema,
  }),
});

export const individualTAValidationSchema = yup.object({
  individual: entityMemberSchema,
});

export const primaryHolderTAValidationSchema = yup.object({
  primaryHolder: entityMemberSchema,
});

export const exemptionStatusSchema: ValidationSchema = {
  usAccreditedCategory: 'required|label:[Us Accredited Category]',
};

export const regCFValidationSchema: ValidationSchema = {
  income: 'required|label:[Income]',
  netWorth: 'required|label:[Net worth]',
};

export const priorOfferingsSchema: ValidationSchema = {
  regCFPriorOfferingsAmount: 'required|label:[Amount invested]',
};

export const accreditationValidationSchema = (
  partialSchema: ValidationSchema = {}
): ValidationSchema => {
  return {
    ...exemptionStatusSchema,
    ...partialSchema,
  };
};

export const rerunAlloySearchValidationSchema = (
  nameRequired: boolean,
  addressRequired: boolean,
  dobRequired: boolean,
  tinRequired: boolean,
  countryCode: string
): ValidationSchema => {
  let schema = {};

  if (nameRequired) {
    schema = {
      ...schema,
      firstName: 'required|label:[First name]',
      lastName: 'required|label:[Last name]',
    };
  }

  if (addressRequired) {
    schema = {
      ...schema,
      ...addPostalCodeIfRequired(
        {
          addressLine1: 'required|label:[Address line 1]',
          city: 'required|label:[City]',
          country: 'required|label:[Country]',
          region: 'required|label:[State/Province]',
        },
        countryCode
      ),
    };
  }

  if (dobRequired) {
    schema = {
      ...schema,
      dateOfBirth: 'requiredDOB|legalAge|label: [Date of birth]',
    };
  }

  if (tinRequired) {
    schema = addTinToSchema(
      {
        ...schema,
        tin: 'required|tin|label:[TIN]|message:[Valid TIN required]',
      },
      countryCode
    );
  }

  return schema;
};
