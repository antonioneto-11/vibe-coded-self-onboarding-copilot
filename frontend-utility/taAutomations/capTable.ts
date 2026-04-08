import type {
  ColDef,
  ICellRendererParams,
  ValueFormatterParams,
} from 'ag-grid-community';
import {BadgesCell} from 'Catalyst/components/Table/CellComponents/BadgesCell';
import InvestmentAmountCell from 'Catalyst/components/Table/CellComponents/InvestmentAmountCell/InvestmentAmountCell.svelte';
import {ProfileCell} from 'Catalyst/components/Table/CellComponents/ProfileCell';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
import type {FilterListItem} from 'Utility/agGridTable/tabFilters';
import {filterOptionsStore, FilterType} from 'Utility/agGridTable/tabFilters';
import {integerMask} from 'Utility/formatters/mask';
import type {
  InvestorInfo,
  InvestorProfilesInformation,
  ShareholderInformation,
} from 'Utility/taAutomations/capTable/types';
import {getDealTitles, getSecurityTypeOptions} from './capTable/data';

// Temporary mock data
export const investorInfo: InvestorInfo = {
  id: 1,
  kind: 'corporation',
  name: 'Kofman Tech Inc.',
  email: 'emailid@website.com',
  location: 'Toronto, ON',
  address: '123 William St. New York, New York, 10038',
  phone: '+1 (608) 3942029',
  members: [
    {
      name: 'Sergei Kofman',
      type: 'Signing Owner',
      address: '456 William St. New York, New York, 10038',
      phone: '+1 (608) 1234567',
    },
    {
      name: 'Demi Wilkonson',
      type: 'Beneficial Owner',
      address: '789 William St. New York, New York, 10038',
      phone: '+1 (608) 3942030',
    },
  ],
};

export const updateColumnDefs = (columnDefs: ColDef[]) => {
  return columnDefs.map(columnDef => {
    const renderedColumns = columnRenderers[columnDef.field];
    if (renderedColumns) {
      return {
        ...columnDef,
        cellRendererSelector: renderedColumns.renderer,
        minWidth: renderedColumns.narrow ? undefined : 250,
      };
    }
    if (columnDef.field === 'numberOfSecurities') {
      return {
        ...columnDef,
        valueFormatter: (params: ValueFormatterParams) => {
          return integerMask(params.data.numberOfSecurities);
        },
      };
    }
    return columnDef;
  });
};

const contactCellRenderer = (params: ICellRendererParams) => {
  return buildCellRendererSelector(params, ProfileCell, {
    name: params.data.name,
    badgeLabel: params.data.profileType,
    email: params.data.email,
    phone: params.data.phone,
  });
};

const investmentAmountCellRenderer = (params: ICellRendererParams) => {
  if (params.node?.rowPinned === 'bottom') {
    return undefined;
  }

  return buildCellRendererSelector(params, InvestmentAmountCell, {
    investmentAmount: params.data.investmentAmount,
  });
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const renderBadges = (params: ICellRendererParams, value: any) => {
  return buildCellRendererSelector(params, BadgesCell, {
    badges: Array.isArray(value) ? value : [value],
  });
};

const dealsCellRenderer = (params: ICellRendererParams) =>
  renderBadges(params, params.data.deals);

const tagNamesCellRenderer = (params: ICellRendererParams) =>
  renderBadges(params, params.data.tagNames);

const columnRenderers: Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  {renderer: (params: any) => any; narrow?: boolean}
> = {
  name: {renderer: contactCellRenderer, narrow: false},
  deals: {renderer: dealsCellRenderer, narrow: false},
  tagNames: {renderer: tagNamesCellRenderer, narrow: false},
  investmentAmount: {renderer: investmentAmountCellRenderer, narrow: true},
};

export const investorProfilesMock: InvestorProfilesInformation[] = [
  {
    id: 1,
    kind: 'individual',
    name: 'John Doe',
    investmentAmount: '$100,000',
    numberOfSecurities: '100',
  },
  {
    id: 2,
    kind: 'joint',
    name: 'Jane Doe and John Doe',
    investmentAmount: '$200,000',
    numberOfSecurities: '200',
  },
  {
    id: 3,
    kind: 'corporation',
    name: 'Some Company',
    investmentAmount: '$300,000',
    numberOfSecurities: '300',
  },
  {
    id: 4,
    kind: 'trust',
    name: 'Some Trust',
    investmentAmount: '$100,000',
    numberOfSecurities: '100',
  },
  {
    id: 5,
    kind: 'managed',
    name: 'IRA',
    investmentAmount: '$200,000',
    numberOfSecurities: '200',
  },
];

export const shareholderInformationMock: ShareholderInformation = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (234) 567-890',
  status: 'Investor',
  tags: ['Tag 1', 'Tag 2', 'Tag 3', 'Tag 4', 'Tag 5', 'Tag 6'],
  notes:
    'Interested in future rounds with us! The client is interested in Reg CF rounds and Common stocks.',
  shareholderLink:
    'https://app.dealmaker-dev.com/companies/1128/shareholders/1',
  investorProfiles: investorProfilesMock,
};

export const semanticVariants = [
  'brand',
  'error',
  'info',
  'neutral',
  'success',
  'warning',
] as const;

export const capTableFilters: FilterListItem[] = [
  {
    label: 'Deals',
    value: 'deals',
    type: FilterType.JSON_ARRAY,
  },
  {
    label: 'Security Type',
    value: 'securityType',
    type: FilterType.STRING,
  },
];

export const getFilterOptions = async (companyId: string): Promise<void> => {
  /* Here will be defined the filter options for the cap table */
  const securityTypeOptions = await getSecurityTypeOptions(companyId);
  const dealTitles = await getDealTitles(companyId);

  filterOptionsStore.set({
    securityType: securityTypeOptions,
    deals: dealTitles,
  });
};
