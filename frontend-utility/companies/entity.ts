import type {Address} from 'Types/address';
import {fetchWithAuth, redirectToLogin} from 'Utility/fetchAuth';

export type Company = {
  id?: string;
  entity?: string;
  entity_label?: string;
  name: string;
  telephone?: string;
  description?: string;
  equity_holder?: string;
  equity_holder_label?: string;
  logo_url?: string;
  logo_file_name?: string;
  delete_logo?: boolean;
  banner_file_name?: string;
  banner_url?: string;
  delete_banner?: boolean;
  background_file_name?: string;
  background_url?: string;
  reply_email?: string;
  company_url?: string;
  primary_color?: string;
  addresses_attributes?: AddressesAttributes;
  billing_name?: string;
  billing_email?: string;
  billing_number_prefix?: string;
  favicon_image_url?: string;
  favicon_image_file_name?: string;
};

export interface CompanyResponse {
  company: Company;
  addresses_attributes: AddressesAttributes;
  message: string;
  redirectUrl: string;
}

export type AddressesAttributes = Address[];

export const ENTITY_TYPE = [
  {
    label: 'Company',
    value: 'company',
  },
  {
    label: 'Fund',
    value: 'fund',
  },
];

export const EQUITY_HOLDER = [
  {
    label: 'Shareholder',
    value: 'shareholder',
  },
  {
    label: 'Warrantholder',
    value: 'warrantholder',
  },
  {
    label: 'Unitholder',
    value: 'unitholder',
  },
];

export const createEntity = async (
  body: FormData,
  forDeal: boolean
): Promise<CompanyResponse> => {
  if (forDeal) {
    body.append('for_deal', forDeal.toString());
  }

  const fetchOptions = {
    method: 'POST',
    body: body,
  };

  try {
    const response = await fetchWithAuth('/companies', fetchOptions);
    return await processResponse(response);
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const editEntity = async (
  body: FormData,
  companyId: string
): Promise<CompanyResponse> => {
  const fetchOptions = {
    method: 'PUT',
    body: body,
  };

  try {
    const response = await fetchWithAuth(
      `/companies/${companyId}`,
      fetchOptions
    );
    if (response.status === 401) {
      redirectToLogin();
    }
    return await processResponse(response);
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

const processResponse = async (
  response: Response
): Promise<CompanyResponse> => {
  if (!response.ok && response.status === 500) {
    throw new Error('Something went wrong.');
  }

  const {data, error} = await response.json();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};
