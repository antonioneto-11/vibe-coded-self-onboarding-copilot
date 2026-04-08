import type {BaseEntity} from 'Store/investorProfile/entityStore';
import {
  addTinToSchema,
  removeTinFromSchema,
} from 'Utility/checkoutFlow/contactInformation/tinMask';
import {
  individualValidationSchema,
  primaryJointValidationSchema,
  secondaryJointValidationOCISchema,
} from 'Utility/validations/schemas';
import type {ValidationSchema} from 'Utility/validations/types';
import {dateIsEmpty} from 'Utility/commons/dateField';
import errors from 'Store/FormValidationStore';

/**
 * @property {ValidationSchema} primarySchema primary holder schema
 * @property {ValidationSchema} secondarySchema secondary holder validation schema
 */
type JointProfileSchemas = {
  primarySchema: ValidationSchema;
  secondarySchema: ValidationSchema;
};

type CheckValidationOptions = {isSecondary: boolean; existingProfile: boolean};

export const getJointSchemas = (
  primaryCountryCode: string,
  secondaryCountryCode: string
): JointProfileSchemas => {
  return {
    primarySchema: addTinToSchema(
      primaryJointValidationSchema(primaryCountryCode),
      primaryCountryCode
    ),
    secondarySchema: addTinToSchema(
      secondaryJointValidationOCISchema(secondaryCountryCode),
      secondaryCountryCode,
      'Secondary'
    ),
  };
};

export const getIndividualSchema = (countryCode: string): ValidationSchema => {
  return addTinToSchema(individualValidationSchema(countryCode), countryCode);
};

export const reservationSchema = (countryCode = 'US'): ValidationSchema => {
  return removeTinFromSchema(individualValidationSchema(countryCode));
};

/**
 * Converts a field key by removing 'Secondary' prefix if dealing with secondary holder
 * @param key - The field key to convert
 * @param isSecondary - Whether this is for a secondary holder
 * @returns The converted key
 */
const convertKey = (key: string, isSecondary: boolean): string =>
  isSecondary ? key.replace('Secondary', '') : key;

/**
 * Checks if a field value is present
 * @param key - The field key to check
 * @param value - The value to validate
 * @returns boolean indicating if the value is present
 */
const checkValuePresence = (key: string, value: string): boolean =>
  key.startsWith('dateOfBirth')
    ? !dateIsEmpty(value)
    : value !== '' && value !== null;

/**
 * Gets required field keys from validation schema
 * @param validation - The validation schema to check
 * @returns Array of required field keys
 */
const getRequiredFields = (validation: ValidationSchema): string[] =>
  Object.keys(validation).filter(key => {
    const rules = validation[key].split('|');
    return rules.includes('required') || rules.includes('requiredDOB');
  });

/**
 * Checks if all required fields in validation schema are present in the store
 *
 * @param validation - Validation schema to check against the store
 * @param store - Store to check for value existence
 * @param options - Validation options
 * @param options.isSecondary - If the store is for a secondary holder
 * @param options.existingProfile - If validating an existing profile. That would fill the errors the first time it loads with required missing fields
 * @returns true if passes validation otherwise false
 */
export const checkValidation = (
  validation: ValidationSchema,
  store: BaseEntity,
  options: CheckValidationOptions = {isSecondary: false, existingProfile: false}
): boolean => {
  const requiredFields = getRequiredFields(validation);
  let isValid = true;

  for (const key of requiredFields) {
    const storeValue = store[convertKey(key, options.isSecondary)];
    const fieldPresent = checkValuePresence(key, storeValue);

    if (!fieldPresent) {
      isValid = false;

      if (!options.existingProfile) break;

      errors.updateErrors(key, {
        error: true,
        fullErrorMessage: 'This field is required',
      });
    }
  }

  return isValid;
};
