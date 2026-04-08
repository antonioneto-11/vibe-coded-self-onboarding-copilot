import {alerts} from 'Store/globalStore';
import {get} from 'svelte/store';
import type {ValidationSchema} from 'Utility/validations/types';
import type {CompanyResponse} from 'Utility/companies/entity';
import {editEntity} from 'Utility/companies/entity';
import {currentCompany} from 'Store/companiesStore';

export type ImagesDeleteRules = {[image_type: string]: boolean};

const formData: FormData = new FormData();

const isObject = (value: string | unknown): boolean =>
  typeof value === 'object' && !(value instanceof File || value === null);

const objectToFormData = (data: unknown, parentKey?: string): void => {
  Object.entries(data).forEach(([key, value]) => {
    const keyWithParent = parentKey ? `${parentKey}[${key}]` : key;

    if (isObject(value)) {
      objectToFormData(value, keyWithParent);
    } else {
      formData.append(keyWithParent, value);
    }
  });
};

const handleResponse = async (data: FormData): Promise<CompanyResponse> => {
  const company = get(currentCompany);
  return editEntity(data, `${company.id}`);
};

export const onSubmit = async (
  event: CustomEvent,
  imagesRules: ImagesDeleteRules
): Promise<void> => {
  if (event?.detail?.isValid) {
    objectToFormData(event?.detail?.data);

    // Setting delete attributes params
    Object.entries(imagesRules).forEach(([key, value]) => {
      if (value) {
        formData.append(key, '1');
      }
    });

    try {
      const response = await handleResponse(formData);
      if (response) {
        alerts.add('success', 'Company Customization updated successfully');

        const redirectUrl = `${response.redirectUrl}?tab=Settings&subtab=customization`;
        window.location.assign(redirectUrl);
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
      formData.delete('company[logo]');
      formData.delete('company[banner]');
      formData.delete('company[favicon_image]');
    }
  }
};

export const validationSchema: ValidationSchema = {
  'company.primary_color': 'optional|hexCode|label:[primary color]',
};
