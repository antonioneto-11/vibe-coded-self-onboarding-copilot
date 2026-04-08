import type {OfferingDetails} from 'Store/deals/agreements/offeringDetailsStore';

import {alerts} from 'Store/globalStore';

import internalApi from 'Utility/internalApi';
import {updateOverviewItems} from 'Utility/deals/launchChecklist/updateOverview';

let abortController = new AbortController();

export const patchAgreement = async (offeringDetails: OfferingDetails) => {
  abortController.abort();
  abortController = new AbortController();

  try {
    const response = await internalApi.patch(
      `deals/${offeringDetails.id}/agreements`,
      {
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(offeringDetails),
        signal: abortController.signal,
      }
    );

    if (response.ok) {
      alerts.add(
        'success',
        'Overview section updated successfully',
        true,
        true
      );

      updateOverviewItems();
    } else if (response.status === 422) {
      const body = await response.json();

      alerts.add('danger', body.error, true, true);
    } else {
      alerts.add('danger', 'Something went wrong', true, true);
    }
  } catch {
    alerts.add('danger', 'Something went wrong', true, true);
  }
};
