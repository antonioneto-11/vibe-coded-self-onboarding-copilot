import api from 'Utility/api';
import {getCompanyIdFromUrl} from 'Utility/url';
import {ApiTarget} from 'Types/api';
import {currentUser} from 'Store/currentUserStore';
import {alerts} from 'Store/globalStore';
import {liveWebinarsStore} from 'Store/engageStore';
import {get} from 'svelte/store';
import type {WebinarSessionLive} from 'Store/engageStore';

export const checkLiveWebinar = async () => {
  try {
    const companyId = getCompanyIdFromUrl();
    if (!get(currentUser)) {
      await currentUser.fetch();
    }

    const response = (await api.getJson(
      ApiTarget.V1,
      `companies/${companyId}/webinars/live_sessions/${get(currentUser).id}`
    )) as WebinarSessionLive[];

    liveWebinarsStore.set(response);
  } catch (_error) {
    alerts.add(
      'danger',
      'Failed to check for live webinars. Please refresh the page and try again.'
    );
  }
};
