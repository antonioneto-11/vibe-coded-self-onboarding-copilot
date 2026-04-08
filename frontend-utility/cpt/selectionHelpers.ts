import type {GridApi} from 'ag-grid-community';

/**
 * Gets selected row IDs based on the table's selection state
 * @param api - GridApi instance from ag-grid
 * @returns Array of selected row IDs as numbers
 */
export const getSelectedRowIds = (api: GridApi): number[] => {
  const selectionState = api.getServerSideSelectionState();
  const selectedNodes = selectionState?.toggledNodes || [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return selectedNodes.map((node: any) => parseInt(node, 10));
};

/**
 * Gets unique test categories for the given row IDs
 * @param api - GridApi instance from ag-grid
 * @param rowIds - Array of row IDs to get test categories for
 * @returns Array of unique test categories
 */
export const getSelectedTestCategories = (
  api: GridApi,
  rowIds: number[]
): string[] => {
  return [
    ...new Set(
      rowIds
        .map((id: number) => {
          const row = api.getRowNode(String(id));
          return row?.data?.test_category;
        })
        .filter(
          (testCategory: string | undefined): testCategory is string =>
            testCategory !== undefined
        )
    ),
  ];
};
