import internalApi from 'Utility/internalApi';

export const createRequest = async (requestData: Object) => {
  try {
    const response = await internalApi.post('setups/assistance', {
      body: JSON.stringify(requestData),
      headers: {'Content-Type': 'application/json'},
    });

    if (!response.ok) {
      return Promise.reject(
        new Error('Something went wrong. Please try again later.')
      );
    }

    return response.json();
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};
