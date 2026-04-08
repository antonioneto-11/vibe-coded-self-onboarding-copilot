import internalApi from 'Utility/internalApi';

export const publish = async (dealId: number) => {
  const response = await internalApi.patch(`deals/${dealId}/publish`);

  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.error);
  }

  return response.json();
};
