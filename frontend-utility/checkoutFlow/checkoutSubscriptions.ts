import {
  dealFlags,
  dealSettings,
  dealType,
  investor,
  deal,
} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {DealType} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {Investor, Deal, Setting} from 'Utility/investorFlow/entity';
import type {DealFeatureFlags} from 'Types/deals/dealFeatureFlags';

let flagStore: DealFeatureFlags = {};
let dealSettingStore: Partial<Setting>;
let dealTypeStore: DealType;
let investorStore: Investor;
let dealStore: Deal;

dealFlags.subscribe(value => {
  flagStore = value;
});
dealSettings.subscribe(value => {
  dealSettingStore = value;
});
dealType.subscribe(value => {
  dealTypeStore = value;
});
investor.subscribe(value => {
  investorStore = value;
});
deal.subscribe(value => {
  dealStore = value;
});

export {flagStore, dealSettingStore, dealTypeStore, investorStore, dealStore};
