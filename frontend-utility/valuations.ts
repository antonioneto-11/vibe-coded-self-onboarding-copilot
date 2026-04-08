import type {CompanyValuation} from 'Store/companies/settings/valuationsStore';
import {alertStore} from 'Store/LocalAlertStore';

export interface ValuationFormData {
  title: string;
  valuation_date: string;
  valuation_amount: string;
  currency: string;
  price_per_share: string;
  notes: string;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export const createEmptyFormData = (): ValuationFormData => ({
  title: '',
  valuation_date: '',
  valuation_amount: '',
  currency: 'USD',
  price_per_share: '',
  notes: '',
});

export const createFormDataFromValuation = (
  valuation: CompanyValuation
): ValuationFormData => ({
  title: valuation.title,
  valuation_date: valuation.valuation_date,
  valuation_amount: valuation.valuation_amount.toString(),
  currency: valuation.currency,
  price_per_share: valuation.price_per_share?.toString() || '',
  notes: valuation.notes || '',
});

export const validateFormData = (
  formData: ValuationFormData
): ValidationResult => {
  const hasRequiredFields =
    formData.title && formData.valuation_date && formData.valuation_amount;

  if (!hasRequiredFields) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Please fill in all required fields',
    });
    return {isValid: false, error: 'Please fill in all required fields'};
  }

  const amount = parseFloat(formData.valuation_amount);
  const isValidAmount = !isNaN(amount) && amount > 0;

  if (!isValidAmount) {
    alertStore.setAlert({
      type: 'danger',
      message: 'Valuation amount must be a positive number',
    });
    return {
      isValid: false,
      error: 'Valuation amount must be a positive number',
    };
  }

  if (formData.price_per_share) {
    const pricePerShare = parseFloat(formData.price_per_share);
    if (isNaN(pricePerShare) || pricePerShare <= 0) {
      alertStore.setAlert({
        type: 'danger',
        message: 'Price per share must be a positive number',
      });
      return {
        isValid: false,
        error: 'Price per share must be a positive number',
      };
    }
  }

  return {isValid: true};
};

export const prepareValuationPayload = (formData: ValuationFormData) => ({
  title: formData.title,
  valuation_date: formData.valuation_date,
  valuation_amount: parseFloat(formData.valuation_amount),
  currency: formData.currency,
  price_per_share: formData.price_per_share
    ? parseFloat(formData.price_per_share)
    : null,
  notes: formData.notes || undefined,
});

export const formatValuationDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getDeleteConfirmationMessage = (
  valuation: CompanyValuation
): string => {
  const formattedDate = formatValuationDate(valuation.valuation_date);
  return `Are you sure you want to delete the valuation from ${formattedDate}?`;
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  CAD: 'C$',
};

export const getCurrencySymbol = (currencyCode: string): string => {
  return CURRENCY_SYMBOLS[currencyCode.toUpperCase()] || '$';
};
