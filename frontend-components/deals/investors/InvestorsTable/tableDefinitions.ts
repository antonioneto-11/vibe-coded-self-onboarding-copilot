import type {ColDef} from 'ag-grid-community';
import type {Filter} from 'Catalyst/components/Table/ContextComponents/utils/tableContext';
import {INVESTOR_STATES} from './mockDatasource';

export const columnDefs: ColDef[] = [
  {
    field: 'name',
    headerName: 'Name',
    minWidth: 200,
    flex: 1,
  },
  {
    field: 'email',
    headerName: 'Email',
    minWidth: 200,
    flex: 1,
  },
  {
    field: 'state',
    headerName: 'Status',
    minWidth: 120,
  },
  {
    field: 'funding_state',
    headerName: 'Funding',
    minWidth: 120,
  },
  {
    field: 'allocated_amount',
    headerName: 'Amount',
    minWidth: 120,
    valueFormatter: params => {
      if (params.value === null || params.value === undefined) return '';
      return `$${Number(params.value).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    },
  },
  {
    field: 'created_at',
    headerName: 'Created',
    minWidth: 150,
    valueFormatter: params => {
      if (!params.value) return '';
      return new Date(params.value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    },
  },
];

export const filterDefinitions: Filter[] = [
  {
    label: 'Status',
    columnKey: 'state',
    filterType: 'text',
    config: {options: INVESTOR_STATES},
  },
  {
    label: 'Funding',
    columnKey: 'funding_state',
    filterType: 'text',
    config: {
      options: [
        {key: 'funded', label: 'Funded'},
        {key: 'unfunded', label: 'Unfunded'},
        {key: 'pending', label: 'Pending'},
        {key: 'overfunded', label: 'Overfunded'},
      ],
    },
  },
];
