import type {BasicInformation, Associate, Portal} from 'Store/companiesStore';
import {fetchWithAuth} from 'Utility/fetchAuth';

export interface HomeResourcesResponse {
  basic_information: BasicInformation;
  portals: Portal[];
  associates: Associate[];
}

export const getHomeResources = async (): Promise<HomeResourcesResponse> => {
  try {
    const url = window.location.href + '/load_home_resources';
    const response = await fetchWithAuth(url, {
      method: 'GET',
      headers: {'content-type': 'application/json'},
    });

    const data = await response.json();

    return data;
  } catch (error) {
    return error;
  }
};
