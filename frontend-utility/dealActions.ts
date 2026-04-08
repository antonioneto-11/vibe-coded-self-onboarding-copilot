import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alerts} from 'Store/globalStore';
import {getDealIdFromUrl as dealId} from 'Utility/url';

export async function amendDeal() {
  try {
    const response = await api.patch(ApiTarget.V1, `deals/${dealId()}/amend`);
    const body = await response.json();

    if (response.ok) {
      window.location.reload();
    } else {
      alerts.add('danger', body.error, true, true);
    }
  } catch (error) {
    alerts.add('danger', error.message || error, true, true);
  }
}

export async function archiveDeal() {
  try {
    const response = await api.patch(ApiTarget.V1, `deals/${dealId()}/archive`);
    const body = await response.json();

    if (response.ok) {
      window.location.reload();
    } else {
      alerts.add('danger', body.error, true, true);
    }
  } catch (error) {
    alerts.add('danger', error.message || error, true, true);
  }
}
