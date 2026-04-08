import type {
  AdvancedFilterModel,
  IServerSideDatasource,
} from 'ag-grid-community';
import type {JoinAdvancedFilterModel} from 'ag-grid-enterprise';

export interface MockInvestor {
  id: number;
  name: string;
  email: string;
  state: string;
  funding_state: string;
  allocated_amount: number;
  created_at: string;
}

// Raw values for mock data generation
const INVESTOR_STATE_VALUES = [
  'signed',
  'accepted',
  'waiting',
  'invited',
  'draft',
];

const FUNDING_STATE_VALUES = ['funded', 'unfunded', 'pending', 'overfunded'];

// Filter options with labels for UI
export const INVESTOR_STATES = [
  {key: 'signed', label: 'Signed'},
  {key: 'accepted', label: 'Accepted'},
  {key: 'waiting', label: 'Waiting'},
  {key: 'invited', label: 'Invited'},
  {key: 'draft', label: 'Draft'},
];

export const FUNDING_STATES = [
  {label: 'Funded', value: 'funded'},
  {label: 'Unfunded', value: 'unfunded'},
  {label: 'Pending', value: 'pending'},
  {label: 'Overfunded', value: 'overfunded'},
];

export type ParsedFilters = {
  [field: string]: string[];
};

const FIRST_NAMES = [
  'Emma',
  'Liam',
  'Olivia',
  'Noah',
  'Ava',
  'James',
  'Sophia',
  'William',
  'Isabella',
  'Oliver',
  'Mia',
  'Benjamin',
  'Charlotte',
  'Elijah',
  'Amelia',
];

const LAST_NAMES = [
  'Smith',
  'Johnson',
  'Williams',
  'Brown',
  'Jones',
  'Garcia',
  'Miller',
  'Davis',
  'Rodriguez',
  'Martinez',
  'Hernandez',
  'Lopez',
  'Gonzalez',
  'Wilson',
  'Anderson',
];

const generateMockInvestor = (id: number): MockInvestor => {
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];

  return {
    id,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    state:
      INVESTOR_STATE_VALUES[
        Math.floor(Math.random() * INVESTOR_STATE_VALUES.length)
      ],
    funding_state:
      FUNDING_STATE_VALUES[
        Math.floor(Math.random() * FUNDING_STATE_VALUES.length)
      ],
    allocated_amount: Math.floor(Math.random() * 100000) + 1000,
    created_at: new Date(
      Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000
    ).toISOString(),
  };
};

// Cache mock data per deal to ensure consistent data across pagination
const mockDataCache = new Map<number, MockInvestor[]>();

const getMockInvestors = (dealId: number, totalCount = 150): MockInvestor[] => {
  if (!mockDataCache.has(dealId)) {
    const investors = Array.from({length: totalCount}, (_, i) =>
      generateMockInvestor(i + 1)
    );
    mockDataCache.set(dealId, investors);
  }
  return mockDataCache.get(dealId)!;
};

type SortModel = {colId: string; sort: 'asc' | 'desc'}[];

/**
 * Sorts investors array based on AG Grid sort model
 */
const sortInvestors = (
  investors: MockInvestor[],
  sortModel: SortModel
): MockInvestor[] => {
  if (!sortModel || sortModel.length === 0) {
    return investors;
  }

  return [...investors].sort((a, b) => {
    for (const {colId, sort} of sortModel) {
      const field = colId as keyof MockInvestor;
      const aVal = a[field];
      const bVal = b[field];

      let comparison = 0;

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal;
      } else if (typeof aVal === 'string' && typeof bVal === 'string') {
        // Handle date strings specially
        if (field === 'created_at') {
          comparison = new Date(aVal).getTime() - new Date(bVal).getTime();
        } else {
          comparison = aVal.localeCompare(bVal);
        }
      }

      if (comparison !== 0) {
        return sort === 'asc' ? comparison : -comparison;
      }
    }
    return 0;
  });
};

/**
 * Parses AG Grid Advanced Filter Model into a simple field -> values map
 */
const parseAdvancedFilterModel = (
  filterModel: AdvancedFilterModel | null | undefined
): ParsedFilters => {
  const result: ParsedFilters = {};

  if (!filterModel) return result;

  const extractConditions = (model: AdvancedFilterModel) => {
    // Check if it's a join filter (AND/OR)
    if ('conditions' in model && model.filterType === 'join') {
      const joinModel = model as JoinAdvancedFilterModel;
      for (const condition of joinModel.conditions) {
        extractConditions(condition);
      }
    } else if ('colId' in model && 'filter' in model) {
      // It's a leaf condition with actual filter value
      const colId = model.colId as string;
      const filterValue = String(model.filter);

      if (!result[colId]) {
        result[colId] = [];
      }
      if (!result[colId].includes(filterValue)) {
        result[colId].push(filterValue);
      }
    }
  };

  extractConditions(filterModel);
  return result;
};

/**
 * Filters investors based on parsed filter conditions
 */
const filterInvestors = (
  investors: MockInvestor[],
  parsedFilters: ParsedFilters
): MockInvestor[] => {
  const filterEntries = Object.entries(parsedFilters).filter(
    ([_, values]) => values.length > 0
  );

  if (filterEntries.length === 0) {
    return investors;
  }

  return investors.filter(investor => {
    return filterEntries.every(([field, allowedValues]) => {
      // Handle search field - search against name (case-insensitive contains)
      if (field === 'search') {
        const searchTerm = allowedValues[0]?.toLowerCase() || '';
        return investor.name.toLowerCase().includes(searchTerm);
      }

      // Regular field matching (exact match for dropdown filters)
      const value = investor[field as keyof MockInvestor];
      return allowedValues.includes(String(value));
    });
  });
};

/**
 * Creates a mock datasource for the investors table
 * Simulates server-side pagination, sorting, and filtering with artificial delay
 */
export const createMockInvestorsDatasource = (
  dealId: number
): IServerSideDatasource => {
  return {
    getRows: async params => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));

      try {
        const {startRow, endRow, sortModel, filterModel} = params.request;
        const allInvestors = getMockInvestors(dealId);

        // Parse AG Grid Advanced Filter Model
        const parsedFilters = parseAdvancedFilterModel(
          filterModel as AdvancedFilterModel | null
        );

        // Apply filtering
        const filteredInvestors = filterInvestors(allInvestors, parsedFilters);

        // Apply sorting
        const sortedInvestors = sortInvestors(filteredInvestors, sortModel);

        // Apply pagination
        const pageData = sortedInvestors.slice(startRow, endRow);

        params.success({
          rowData: pageData,
          rowCount: filteredInvestors.length,
        });
      } catch (error) {
        console.error('[Investors Datasource] Error:', error);
        params.fail();
      }
    },
  };
};
