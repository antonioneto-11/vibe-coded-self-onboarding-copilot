import * as yup from 'yup';
import {countryRequiresPostalCode} from 'Utility/commons/countries/postalCodeRequirement';

export const dealSetupValidationSchema = yup.object({
  deal_setup: yup.object({
    title: yup.string().label('Offering name').required(),
    issuerCountry: yup.string().label('Issuer country'),
    isOfferingTypeKnown: yup.boolean().required(),
    offeringType: yup
      .string()
      .label('Offering type')
      .when('isOfferingTypeKnown', (isOfferingTypeKnown, schema) => {
        if (isOfferingTypeKnown.some(value => value === true)) {
          return schema.required();
        }
        return schema;
      }),
    raiseKind: yup
      .string()
      .label('Raise kind')
      .when('isOfferingTypeKnown', (isOfferingTypeKnown, schema) => {
        if (isOfferingTypeKnown.some(value => value === false)) {
          return schema.required();
        }
        return schema;
      }),
    raiseConstituents: yup
      .string()
      .label('Raise constituent')
      .when(
        ['isOfferingTypeKnown', 'raiseKind'],
        ([isOfferingTypeKnown, raiseKind], schema) => {
          if (!isOfferingTypeKnown && raiseKind === 'marketed_raise') {
            return schema.required();
          }
          return schema;
        }
      ),
    raiseThreshold: yup
      .string()
      .label('Raise threshold')
      .when(
        ['isOfferingTypeKnown', 'raiseConstituents', 'issuerCountry'],
        ([isOfferingTypeKnown, raiseConstituents, issuerCountry], schema) => {
          if (
            !isOfferingTypeKnown &&
            raiseConstituents === 'all_kinds_of_investors' &&
            issuerCountry === 'US'
          ) {
            return schema.required();
          }
          return schema;
        }
      ),
  }),
});

const addressSchema = {
  addressLine1: yup.string().label('Address line 1').required(),
  city: yup.string().label('City').required(),
  countryCode: yup.string().label('Country').required(),
  regionCode: yup.string().label('State/province').required(),
  postalCode: yup
    .string()
    .label('ZIP/Postal code')
    .when('countryCode', {
      is: (countryCode: string) => countryRequiresPostalCode(countryCode),
      then: schema => schema.required(),
      otherwise: schema => schema,
    }),
};

const industriesSchema = yup
  .array()
  .of(yup.string())
  .min(1, 'You must pick at least one industry')
  .label('Industries')
  .required();

export const companyValidationSchema = yup.object({
  deal_setup: yup.object({
    company_id: yup.string().label('Issuer').required(),
    ...addressSchema,
    industries: industriesSchema,
  }),
  company: yup.object({
    name: yup.string().label('Company name').required(),
    ...addressSchema,
    industries: industriesSchema,
  }),
});
