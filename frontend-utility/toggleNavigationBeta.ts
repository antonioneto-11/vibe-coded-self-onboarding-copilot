import api from 'Utility/api';
import {originURL} from 'Utility/fetchAuth';
import {ApiTarget} from 'Types/api';

export const toggleNavigationBeta = async (
  userID: number,
  redirectTo = '/dashboard'
) => {
  try {
    const navigationBetaPath = `users/${userID}/navigation_beta`;
    const response = await api.get(ApiTarget.V1, navigationBetaPath);

    if (response.status === 200) {
      window.location.href = new URL(redirectTo, originURL).href;
    }
  } catch (error) {
    console.error('Error toggling navigation beta', error);
  }
};
