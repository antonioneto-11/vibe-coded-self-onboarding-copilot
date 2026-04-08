import type {ApexAxisChartSeries} from 'apexcharts/types';
import type {CampaignAnalyticSeries} from 'Types/Ttw/TtwTypes';

export const reservationsAndIncompleteMock: CampaignAnalyticSeries[] = [
  {
    name: 'Complete',
    data: [
      {
        key: 'Jan-24',
        value: 2456,
      },
      {
        key: 'Feb-24',
        value: 2856,
      },
      {
        key: 'Mar-24',
        value: 2426,
      },
    ],
  },
  {
    name: 'Incomplete',
    data: [
      {
        key: 'Jan-24',
        value: 4456,
      },
      {
        key: 'Feb-24',
        value: 4356,
      },
      {
        key: 'Mar-24',
        value: 4526,
      },
    ],
  },
  {
    name: 'Leads',
    data: [
      {
        key: 'Jan-24',
        value: 6456,
      },
      {
        key: 'Feb-24',
        value: 5356,
      },
      {
        key: 'Mar-24',
        value: 5526,
      },
    ],
  },
];

export const linearDataColors = [
  '#29A197',
  '#88D3CC',
  '#59FDAB',
  '#5E5E5E',
  '#C6C6C6',
];

export const series = (
  series: CampaignAnalyticSeries[]
): ApexAxisChartSeries => {
  return series.map((serie, idx) => {
    return {
      name: serie.name,
      data: serie.data.map(data => data.value),
      color: linearDataColors[idx],
    };
  });
};

export const categories = (category: CampaignAnalyticSeries[]): string[] => {
  return category?.shift()?.data?.map(item => item.key);
};
