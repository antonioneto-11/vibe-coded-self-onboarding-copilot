import {alerts} from 'Store/globalStore';
import {sentEvent} from 'Utility/messenger';

export const moneyFormat = (v: number): string => {
  return v < 0 ? `- $${numberFormat(v * -1)}` : `$${numberFormat(Math.abs(v))}`;
};

export const numberFormat = (v: number): string =>
  new Intl.NumberFormat().format(v);

export const totalSum = value => value.reduce((acc, d) => acc + d.value, 0);

export const kinds = [
  {value: 'investmentAmount', label: 'Investment amount', format: moneyFormat},
  {
    value: 'numberOfInvestments',
    label: 'Number of investments',
    format: numberFormat,
  },
  {
    value: 'numberOfSecurities',
    label: 'Number of securities',
    format: numberFormat,
  },
];

export const getFormatByKind = (value: string) =>
  kinds.find(kind => kind.value === value).format;

export const preparePayments = data =>
  data.reduce((obj, item) => {
    obj[item.label] = item.value;
    return obj;
  }, {});

export const onFailure = () => {
  window.scrollTo(0, 0);
  alerts.add('danger', 'Action is not available.');
};

export const onClickCountersign = async () => {
  await sentEvent('dm.deal.countersign');
};
