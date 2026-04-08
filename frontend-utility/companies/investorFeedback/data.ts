import type {ColDef, ICellRendererParams} from 'ag-grid-community';
import type {TableParams, RowData} from 'Utility/agGridTable/types';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
import {BadgesCell} from 'Catalyst/components/Table/CellComponents/BadgesCell';
import {BadgeColor} from 'Catalyst/components/Badge';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';

export type InvestorFeedbackRow = {
  id: number;
  investor: string;
  investorUrl: string;
  deal: string;
  whyInvested: string | null;
  howCanHelp: string[];
  howCanHelpOther?: string;
  visible: boolean;
  createdAt: string;
};

type InvestorFeedbackResponse = {
  id: number;
  investorId: number;
  investor: string;
  investorUrl: string;
  deal: string;
  whyInvested: string | null;
  howCanHelp: string[];
  howCanHelpOther?: string | null;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
};

export type InvestorFeedbackData = {
  rows: InvestorFeedbackRow[];
  rowsCount: number;
};

export type ColumnDefinitionGroups = {
  feedbackColumns: ColDef[];
};

const howCanHelpCellRenderer = (params: ICellRendererParams) => {
  if (params.node?.rowPinned === 'bottom') {
    return undefined;
  }

  const howCanHelp = params.data?.howCanHelp || [];
  const howCanHelpOther = params.data?.howCanHelpOther;

  const badges: string[] = [];

  howCanHelp.forEach(option => {
    if (option === 'Other' && howCanHelpOther) {
      badges.push(`Other: ${howCanHelpOther}`);
    } else if (option !== 'Other') {
      badges.push(option);
    }
  });

  if (howCanHelp.includes('Other') && !howCanHelpOther) {
    badges.push('Other');
  }

  if (badges.length === 0) {
    return undefined;
  }

  return buildCellRendererSelector(params, BadgesCell, {
    badges,
    semantic: BadgeColor.INFO,
  });
};

const investorFeedbackRowFactory = (
  data: InvestorFeedbackResponse
): InvestorFeedbackRow => {
  return {
    id: data.id,
    investor: data.investor,
    investorUrl: data.investorUrl,
    deal: data.deal,
    whyInvested: data.whyInvested,
    howCanHelp: data.howCanHelp || [],
    howCanHelpOther: data.howCanHelpOther || undefined,
    visible: data.visible,
    createdAt: data.createdAt,
  };
};

const buildInvestorFeedbackQuery = (params?: TableParams): URLSearchParams => {
  const queryParams = new URLSearchParams();
  const snakeCaseParams = snakeCaseKeys(params || {});

  Object.entries(snakeCaseParams).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      queryParams.append(key, String(value));
    }
  });

  return queryParams;
};

export const getInvestorFeedbackColumnDefs =
  async (): Promise<ColumnDefinitionGroups> => {
    const columnDefs: ColDef[] = [
      {
        field: 'investor',
        headerName: 'Investor',
        flex: 1,
        minWidth: 200,
        sortable: false,
      },
      {
        field: 'deal',
        headerName: 'Deal',
        flex: 1,
        minWidth: 180,
        sortable: false,
      },
      {
        field: 'whyInvested',
        headerName: 'Why Invested',
        flex: 2,
        minWidth: 250,
        valueFormatter: params => {
          return params.value || 'N/A';
        },
      },
      {
        field: 'howCanHelp',
        headerName: 'How Can Help',
        flex: 2,
        minWidth: 300,
        cellRendererSelector: howCanHelpCellRenderer,
        valueFormatter: undefined,
        sortable: false,
      },
      {
        field: 'visible',
        headerName: 'Visible',
        flex: 0.8,
        minWidth: 100,
        valueFormatter: params => {
          return params.value ? 'Yes' : 'No';
        },
      },
      {
        field: 'createdAt',
        headerName: 'Created At',
        flex: 1,
        minWidth: 150,
        valueFormatter: params => {
          if (!params.value) return 'N/A';
          const date = new Date(params.value);
          return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });
        },
      },
    ];

    return Promise.resolve({
      feedbackColumns: columnDefs,
    });
  };

export const getInvestorFeedbackData = async (
  companyId: string,
  params?: TableParams
): Promise<InvestorFeedbackData> => {
  try {
    const queryParams = buildInvestorFeedbackQuery(params);
    const url = `companies/${companyId}/investor_feedback?${queryParams.toString()}`;

    const response = await api.get(ApiTarget.V1, url);

    if (!response.ok) {
      throw new Error('Failed to fetch investor feedback');
    }

    const data = await response.json();
    const camelizedData = camelizeKeys(data) as {
      items: InvestorFeedbackResponse[];
    };

    const rowsCount = Number(response.headers?.get('x-total') || 0);

    return {
      rows: (camelizedData.items || []).map(investorFeedbackRowFactory),
      rowsCount,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const getInvestorFeedbackSummaryFooter = async (
  _companyId: string,
  _params: TableParams
): Promise<RowData | null> => {
  // TODO: Replace with actual API call when summary is needed
  return Promise.resolve(null);
};
