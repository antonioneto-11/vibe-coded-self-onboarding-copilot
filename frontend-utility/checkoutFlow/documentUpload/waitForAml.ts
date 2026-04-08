import {
  fetchInvestor,
  investor,
} from 'Store/ibex/checkouts/investorCheckoutStore';
import {InvestorCheckoutState} from 'Store/ibex/checkouts/sectionsStore';
import {pushDocumentSection} from 'Utility/ibex/checkouts/sectionsStore';
import type {Investor} from 'Utility/investorFlow/entity';
import {getEnvironmentVariable} from 'Utility/document';

/**
 * Resolves to true if checkout state changes to document_upload within 6 retries of fetchInvestor
 *
 * @returns {Promise<boolean>} A promise that when fulfilled contains the result of waiting for AML
 */
const waitForAml = (
  expectedState = InvestorCheckoutState.DOCUMENT_UPLOAD
): Promise<boolean> => {
  // this promise to allow the caller to wait for resolution
  return new Promise(resolve => {
    let currentInvestor: Investor;
    const unsub = investor.subscribe(val => (currentInvestor = val));

    /**
     * Unsubscribes from the store then resolves the promise.
     * @param val result for the promise
     */
    const resolver = (val: boolean): void => {
      unsub();
      resolve(val);
    };

    let retries = Number(getEnvironmentVariable('SVELTE_APP_AML_RETRIES')) || 4;
    const backOff = 200;

    if (!currentInvestor) {
      return resolver(false);
    }

    // needs to be run on an interval up to 4 times
    const checkDocsRequired = async (timeout: number) => {
      await fetchInvestor(currentInvestor.id);

      retries -= 1;

      if (currentInvestor.checkout_state === expectedState) {
        pushDocumentSection();
        return resolver(true);
      } else if (retries === 0) {
        return resolver(false);
      }

      setTimeout(checkDocsRequired, timeout, timeout + backOff);
    };

    setTimeout(checkDocsRequired, 1000, 500);
  });
};

export default waitForAml;
