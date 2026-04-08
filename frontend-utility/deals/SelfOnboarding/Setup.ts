import {fetchWithAuth} from 'Utility/fetchAuth';
import {dealSetupStore} from 'Store/deals/setupStore';
import {get} from 'svelte/store';

export const sendAssistanceEmail = async (body: object) => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      '/deals/setups/setup_assistance_request',
      fetchOptions
    );
    if (!response.ok && response.status === 500)
      throw new Error('Something went wrong.');

    const {data, error} = await response.json();

    if (error) throw new Error(error.message);

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const uploadDocument = async (
  file: string,
  documentType: string,
  dealId: number
) => {
  const formData: FormData = new FormData();
  let paramName: string;
  let url: string;

  if (documentType === 'termsAndConditions') {
    paramName = 'terms_and_conditions[file]';
    url = `/deals/${dealId}/agreement/upload_terms_and_conditions`;
  } else {
    paramName = 'additional_document[file]';
    url = `/deals/${dealId}/supporting_documents`;
  }

  formData.append(paramName, file);

  const fetchOptions = {
    method: 'POST',
    body: formData,
  };

  try {
    const response = await fetchWithAuth(url, fetchOptions);

    // unsupported media type code for invalid file formats
    if (response.status === 415) throw new Error(response.statusText);

    const {data} = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const createDealSetup = async body => {
  const fetchOptions = {
    method: 'POST',
    body: body,
  };

  try {
    const response = await fetchWithAuth('/deals/setups', fetchOptions);
    const {data, error} = await response.json();

    if (!response.ok || error) {
      throw new Error(error.message ?? 'Something went wrong.');
    }

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateDealSetup = async body => {
  const fetchOptions = {
    method: 'PUT',
    body: body,
  };

  try {
    const response = await fetchWithAuth(
      `/deals/setups/${get(dealSetupStore).id}`,
      fetchOptions
    );
    const {data, error} = await response.json();

    if (!response.ok || error) {
      throw new Error(error.message ?? 'Something went wrong.');
    }

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};
