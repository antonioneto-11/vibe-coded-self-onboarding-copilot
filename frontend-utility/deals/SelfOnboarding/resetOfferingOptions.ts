import {dealSetupStore} from 'Store/deals/setupStore';

export const resetOfferingOptions = isOfferingTypeKnown => {
  if (isOfferingTypeKnown) {
    dealSetupStore.updateValues({
      raiseKind: '',
      raiseConstituents: '',
      raiseThreshold: '',
    });
  } else {
    dealSetupStore.updateValues({
      offeringTypeId: '',
      offeringTypeLabel: '',
    });
  }
};
