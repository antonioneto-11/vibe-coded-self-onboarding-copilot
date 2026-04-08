import type {
  ColDef,
  ICellRendererParams,
  ValueFormatterParams,
} from 'ag-grid-community';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
import {formattedDate} from 'Utility/formattedDate';
import {ProfileCell} from 'Catalyst/components/Table/CellComponents/ProfileCell';
import {BadgesCell} from 'Catalyst/components/Table/CellComponents/BadgesCell';
import {BadgeColor} from 'Catalyst/components/Badge';
import InvestmentStatusCell from 'Components/deals/investors/InvestorsTable/InvestmentStatusCell.svelte';
import InvestmentValueCell from 'Components/deals/investors/InvestorsTable/InvestmentValueCell.svelte';
import FundingStateCell from 'Components/deals/investors/InvestorsTable/FundingStateCell.svelte';

export const dateFormatter = (params: ValueFormatterParams) => {
  if (!params.value) return '';
  const date = new Date(params.value);
  if (Number.isNaN(date.getTime())) return '';
  return formattedDate(String(params.value));
};

const arrayFormatter = (params: ValueFormatterParams) =>
  Array.isArray(params.value) ? params.value.join(', ') : '';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const currencyValueGetter = (params: any): string => {
  return params.data?.investor_currency || 'USD';
};

const tagsCellRenderer = (params: ICellRendererParams) => {
  const tags: string[] = params.data?.tags || [];
  if (!tags.length) return undefined;

  return buildCellRendererSelector(params, BadgesCell, {
    badges: tags,
    semantic: BadgeColor.INFO,
  });
};

const nameCellRenderer = (params: ICellRendererParams) => {
  const rawEmail = params.data?.user?.email || '';
  const email =
    typeof rawEmail === 'string' &&
    rawEmail.trim().toLowerCase() === '(offline investor)'
      ? ''
      : rawEmail;

  return buildCellRendererSelector(params, ProfileCell, {
    name: params.data?.name || '',
    badgeLabel: '',
    email,
    phone: params.data?.phone_number || '',
  });
};

const investorStatusCellRenderer = (params: ICellRendererParams) => {
  const value = params.value ?? params.data?.status_display ?? '';
  if (!value) return undefined;

  return buildCellRendererSelector(params, InvestmentStatusCell, {
    value: String(value),
  });
};

export const formatSecurityPrice = (
  priceInCents: number | null | undefined
): string | null => {
  if (priceInCents === null || priceInCents === undefined) return null;
  const priceInDollars = priceInCents / 100;
  // Format with appropriate decimal places (up to 4 for sub-penny prices)
  return `$${priceInDollars.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })}`;
};

const valueCellRenderer = (params: ICellRendererParams) => {
  const investmentAmount = params.data?.investment_amount;
  if (investmentAmount === null || investmentAmount === undefined)
    return undefined;

  return buildCellRendererSelector(params, InvestmentValueCell, {
    investmentAmount,
    numberOfSecurities: params.data?.number_of_securities,
    securityPrice: formatSecurityPrice(params.data?.security_price),
    options: {currency: currencyValueGetter(params)},
  });
};

const fundingStateCellRenderer = (params: ICellRendererParams) => {
  const value = params.value ?? params.data?.funding_state ?? '';
  if (!value) return undefined;

  return buildCellRendererSelector(params, FundingStateCell, {
    value: String(value),
  });
};

export const investorsColumnDefs: ColDef[] = [
  {
    headerName: 'Name',
    colId: 'name',
    minWidth: 250,
    pinned: 'left',
    lockPosition: 'left',
    suppressMovable: true,
    sortable: true,
    cellRendererSelector: nameCellRenderer,
    valueGetter: params => params.data?.name || '',
  },
  {
    headerName: 'Investment Status',
    field: 'status_display',
    colId: 'status',
    minWidth: 220,
    sortable: true,
    cellRendererSelector: investorStatusCellRenderer,
    valueGetter: params => params.data?.status_display || '',
  },
  {
    headerName: 'Investment Details',
    field: 'sub_status_display',
    colId: 'sub_status',
    minWidth: 400,
    sortable: false,
    valueGetter: params => params.data?.sub_status_display || '',
  },
  {
    headerName: 'Date Invited',
    field: 'invited_at',
    colId: 'invited_at',
    minWidth: 270,
    sortable: true,
    cellRenderer: dateFormatter,
  },
  {
    headerName: 'Date Accepted',
    field: 'accepted_at',
    colId: 'accepted_at',
    sortable: false,
    hide: true,
    cellRenderer: dateFormatter,
  },
  {
    headerName: 'Signed date',
    field: 'signed_at',
    colId: 'signed_at',
    hide: true,
  },
  {
    headerName: 'Date Funded',
    field: 'funded_at',
    colId: 'funded_at',
    hide: true,
  },
  {
    headerName: 'Value',
    field: 'investment_amount',
    minWidth: 180,
    sortable: true,
    cellRendererSelector: valueCellRenderer,
  },
  {
    headerName: 'Funding State',
    field: 'funding_state',
    minWidth: 150,
    sortable: false,
    cellRendererSelector: fundingStateCellRenderer,
  },
  {
    headerName: 'Funded amount',
    field: 'funds_value',
    colId: 'funds_value',
    hide: true,
    suppressColumnsToolPanel: true,
    sortable: false,
  },
  {
    headerName: 'US Accredited Investor Status',
    field: 'us_accreditation_status',
    minWidth: 240,
    sortable: false,
  },
  {
    headerName: 'Tags',
    field: 'tags',
    minWidth: 150,
    sortable: false,
    cellRendererSelector: tagsCellRenderer,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'Notes',
    field: 'notes',
    minWidth: 240,
    sortable: false,
  },
  {
    headerName: 'Beneficial address',
    field: 'beneficial_address',
    minWidth: 280,
    sortable: false,
  },
  {
    headerName: 'Incentive plan',
    field: 'incentive_plan',
    minWidth: 180,
    sortable: false,
  },
  {
    headerName: 'Incentive tier',
    field: 'incentive_tier',
    minWidth: 160,
    sortable: false,
  },
  {
    headerName: 'State',
    field: 'state',
    minWidth: 140,
    sortable: false,
    hide: true,
  },
  {
    headerName: 'UTM Source',
    field: 'utm_source',
    minWidth: 160,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Medium',
    field: 'utm_medium',
    minWidth: 160,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Campaign',
    field: 'utm_campaign',
    minWidth: 180,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Term',
    field: 'utm_term',
    minWidth: 160,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Content',
    field: 'utm_content',
    minWidth: 180,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Custom',
    field: 'utm_custom',
    minWidth: 180,
    sortable: false,
    valueFormatter: arrayFormatter,
  },
  {
    headerName: 'UTM Full String',
    field: 'utm_full_string',
    minWidth: 320,
    sortable: false,
  },
];
