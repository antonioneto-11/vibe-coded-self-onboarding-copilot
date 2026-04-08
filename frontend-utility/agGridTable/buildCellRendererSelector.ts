import CellRenderer from 'Utility/agGridTable/CellRenderer';
import {type ICellRendererParams} from 'ag-grid-community';

export const buildCellRendererSelector = (
  agGridParams: ICellRendererParams,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  svelteComponent: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  svelteComponentProps: any
) => {
  if (agGridParams.node?.rowPinned) {
    return null;
  }

  return {
    component: CellRenderer,
    params: {
      svelteComponent: svelteComponent,
      svelteComponentProps: svelteComponentProps,
    },
  };
};
