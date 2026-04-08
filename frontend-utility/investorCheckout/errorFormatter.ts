import {isInvestmentLimitError} from './investorConfirmation';

export type ErrorType = 'investment_limit' | 'validation' | 'unknown';

export type FormattedError = {
  type: ErrorType;
  message?: string;
  investmentLimit?: number;
  securitiesLimit?: number;
  belowMinimum?: boolean;
  validationMessages?: string[];
};

/**
 * Formats errors from the investor confirmation API into a structured format
 * that can be easily consumed by components.
 *
 * Handles three types of errors:
 * 1. Investment limit errors (investment_limit, number_of_securities, below_minimum)
 * 2. Validation errors (structured as {error: {field: ["message"]}})
 * 3. Unknown errors
 *
 * @param error - The error object from the API
 * @returns A formatted error object with type, message, and relevant fields
 */
export const formatInvestorConfirmationError = (
  error: unknown
): FormattedError => {
  // Handle investment limit errors
  if (isInvestmentLimitError(error)) {
    return {
      type: 'investment_limit',
      investmentLimit:
        error.investment_limit !== undefined
          ? error.investment_limit * 100
          : undefined,
      securitiesLimit: error.number_of_securities,
      belowMinimum: !!error.below_minimum,
    };
  }

  // Handle validation errors structured as {error: {field: ["message"]}}
  if (
    typeof error === 'object' &&
    error !== null &&
    'error' in error &&
    typeof error.error === 'object' &&
    error.error !== null
  ) {
    const validationErrors = error.error;
    const errorMessages: string[] = [];

    // Extract error messages from the validation error object
    for (const messages of Object.values(validationErrors)) {
      if (Array.isArray(messages)) {
        errorMessages.push(...messages);
      } else if (typeof messages === 'string') {
        errorMessages.push(messages);
      }
    }

    return {
      type: 'validation',
      message:
        errorMessages.length > 0 ? errorMessages.join('. ') + '.' : undefined,
      validationMessages: errorMessages,
    };
  }

  // Handle unknown errors
  return {
    type: 'unknown',
    message:
      error instanceof Error
        ? error.message
        : 'Something went wrong updating accreditation information. Try again.',
  };
};
