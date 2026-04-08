import {alerts} from 'Store/globalStore';
import {get} from 'svelte/store';
import type {ValidationSchema} from 'Utility/validations/types';
import type {CompanyResponse} from 'Utility/companies/entity';
import {editEntity} from 'Utility/companies/entity';
import {
  currentCompany,
  currentCompanyBillingAddress,
} from 'Store/companiesStore';

const formData: FormData = new FormData();

const isObject = (value: string | object | unknown): boolean =>
  typeof value === 'object' && !(value instanceof File || value === null);

export const objectToFormData = (data: object, parentKey?: string): void => {
  Object.entries(data).forEach(([key, value]) => {
    const keyWithParent = parentKey ? `${parentKey}[${key}]` : key;

    if (isObject(value)) {
      objectToFormData(value, keyWithParent);
    } else {
      formData.append(keyWithParent, value);
    }
  });
};

export const handleResponse = async (
  data: FormData
): Promise<CompanyResponse> => {
  const company = get(currentCompany);
  return await editEntity(data, `${company.id}`);
};

export const onSubmit = async (event: CustomEvent): Promise<void> => {
  if (event?.detail?.isValid) {
    objectToFormData(event?.detail?.data);

    try {
      const response = await handleResponse(formData);
      if (response) {
        const companyFormData = event.detail.data.company;
        // Get store entities to manipulate them
        const companyData = get(currentCompany);
        // set store entities with updated values
        currentCompany.set({
          ...companyData,
          billing_name: companyFormData.billing_name,
          billing_email: companyFormData.billing_email,
          telephone: companyFormData.telephone,
        });
        currentCompanyBillingAddress.set(companyFormData.addresses_attributes);
        // Show success alert
        alerts.add('success', 'Billing information updated successfully');
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    }
  }
};

export const validationSchema: ValidationSchema = {
  'company.billing_name': 'optional|label:[billing name]',
  'company.billing_email': 'optional|label:[billing email]',
};
