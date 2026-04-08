import {get} from 'svelte/store';
import {
  EmbeddedFlowState,
  viewState,
  hosted,
  isCheckoutRoute,
  investor,
} from 'Store/InvestorFlowStore';
import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';

export const transitionToAuthentication = () => {
  if (get(embeddedWebComponent)) {
    viewState.set(EmbeddedFlowState.AUTHENTICATION);
  } else {
    viewState.set(EmbeddedFlowState.ACCESS_LINK);
  }
};

export const transitionToApplication = () => {
  if (get(isCheckoutRoute)) {
    const currentInvestor = get(investor);
    window.location.assign(
      `/ibex/members/${currentInvestor.subscription_id}/checkouts`
    );
    return;
  }

  if (get(hosted)) {
    transitionToAuthentication();
  } else {
    viewState.set(EmbeddedFlowState.QUESTION_FLOW);
  }
};
