import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';
import {
  OverviewStepName,
  SectionName,
  launchChecklistStore,
} from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
import {get} from 'svelte/store';

export const updateOverviewItems = () => {
  launchChecklistStore.updateProgress(
    SectionName.OVERVIEW,
    OverviewStepName.SET_OFFERING_NAME,
    !!get(offeringDetailsStore).title
  );

  launchChecklistStore.updateProgress(
    SectionName.OVERVIEW,
    OverviewStepName.SET_SECURITY_TYPE,
    !!get(offeringDetailsStore).security_type
  );

  launchChecklistStore.updateProgress(
    SectionName.OVERVIEW,
    OverviewStepName.SET_PRICE_PER_UNIT,
    !!get(offeringDetailsStore).price_per_security
  );

  launchChecklistStore.updateProgress(
    SectionName.OVERVIEW,
    OverviewStepName.EDIT_PAGE_URL,
    !!get(offeringDetailsStore).page_url.directory
  );

  if (get(offeringDetailsStore).kind === 'reg_cf') {
    launchChecklistStore.updateProgress(
      SectionName.OVERVIEW,
      OverviewStepName.SET_MINIMUM_OFFERING,
      !!get(offeringDetailsStore).minimum_raise_amount
    );
  }

  launchChecklistStore.updateProgress(
    SectionName.OVERVIEW,
    OverviewStepName.UPLOAD_TERMS_AND_CONDITIONS,
    !!get(offeringDetailsStore).has_terms_and_conditions
  );
};
