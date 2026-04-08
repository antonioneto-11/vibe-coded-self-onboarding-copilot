import {get} from 'svelte/store';
import {
  dealFlags,
  fetchInvestor,
} from 'Store/ibex/checkouts/investorCheckoutStore';
import {getInvestorIncentiveTierStore} from 'Store/incentiveTierStore';

const loadInvestmentDetails = (
  dealId: number,
  investorId: number
): Promise<[void, void]> => {
  return Promise.all([
    fetchInvestor(investorId),
    getInvestorIncentiveTierStore(dealId, get(dealFlags), investorId),
  ]);
};

export default loadInvestmentDetails;
