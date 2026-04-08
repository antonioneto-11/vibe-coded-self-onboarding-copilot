import internalApi from 'Utility/internalApi';

export const getOfferingType = async dealSetup => {
  if (!dealSetup)
    return Promise.reject(new Error('Deal setup cannot be empty'));

  const apiUrl = '/setups/offering_types';
  const params = {
    issuer_country: dealSetup.countryCode,
    raise_kind: dealSetup.raiseKind,
    raise_constituents: dealSetup.raiseConstituents,
    raise_threshold: dealSetup.raiseThreshold,
    additional_jurisdictions: dealSetup.additionalJurisdictions.join(','),
  };

  const url = `${apiUrl}?${new URLSearchParams(params).toString()}`;

  try {
    const response = await internalApi.get(url);

    const data = await response.text();

    if (response.status !== 200) {
      throw new Error('Something went wrong.');
    }

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
