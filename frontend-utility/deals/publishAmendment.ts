import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
import {get} from 'svelte/store';

export const publishAmendment = async (userId, keyParam) => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify({
      amendment: {
        key: keyParam,
        user_id: userId,
      },
    }),
    headers: {'content-type': 'application/json'},
  };
  const url: URL = new URL(
    `deals/${get(offeringDetailsStore).id}/publication`,
    originURL
  );

  try {
    await fetchWithAuth(url.toString(), fetchOptions);
  } catch (error) {
    console.error(error);
  }
};
