<script context="module">
  import {Story} from '@storybook/addon-svelte-csf';
  import ProfileCell from 'Catalyst/components/Table/CellComponents/ProfileCell/ProfileCell.svelte';
  import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
  import {
    TableContextProvider,
    BaseTable,
    Search,
    AddFilterButton,
    FilterBadges,
    Pagination,
  } from './ContextComponents';

  const contactsData = [
    {
      id: 1,
      contact: {
        firstName: 'Olivia',
        lastName: 'Rhye',
      },
      profileType: 'Individual',
      amountInvested: 23750,
      location: 'Toronto, ON',
      tags: '506C Deal',
      email: 'olivia@example.com',
      phone: '123-456-7890',
      createdAt: '2025-10-08',
    },
    {
      id: 2,
      contact: {
        firstName: 'Phoenix',
        lastName: 'Baker',
      },
      profileType: 'Joint',
      amountInvested: 100000,
      location: 'Arlington, VA',
      tags: '506C Deal, Top Investor',
      notes: 'Interested in future rounds with us!',
      email: 'phoenix@example.com',
      createdAt: '2025-10-22',
    },
    {
      id: 3,
      contact: {
        firstName: 'Ahmad',
        lastName: 'George',
      },
      profileType: 'Corporation',
      amountInvested: 50000,
      location: 'Toronto, ON',
      tags: 'Top Investor',
      email: 'ahmad@example.com',
      phone: '123-456-7890',
      createdAt: '2025-11-15',
    },
    {
      id: 4,
      contact: {
        firstName: 'Leo',
        lastName: 'Westervelt',
      },
      profileType: 'Trust',
      amountInvested: null,
      location: 'Ottawa, ON',
      tags: 'Final step of funnel',
      email: 'leo@example.com',
      phone: '123-456-7890',
      createdAt: '2025-12-03',
    },
    {
      id: 5,
      contact: {
        firstName: 'Paityn',
        lastName: 'Stanton',
      },
      profileType: 'Managed',
      amountInvested: null,
      location: 'Toronto, ON',
      tags: 'Final step of funnel',
      email: 'paityn@example.com',
      createdAt: '2025-12-28',
    },
    {
      id: 6,
      contact: {
        firstName: 'Sarah',
        lastName: 'Connor',
      },
      profileType: 'Individual',
      amountInvested: 75000,
      location: 'Los Angeles, CA',
      tags: 'VIP',
      email: 'sarah@example.com',
      phone: '555-123-4567',
      createdAt: '2026-01-14',
    },
    {
      id: 7,
      contact: {
        firstName: 'John',
        lastName: 'Smith',
      },
      profileType: 'Corporation',
      amountInvested: 250000,
      location: 'New York, NY',
      tags: 'Top Investor',
      email: 'john@example.com',
      createdAt: '2026-02-05',
    },
  ];

  const formatCurrency = value => {
    if (value === null || value === undefined) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const contactsColumnDefs = [
    {
      field: 'contact',
      minWidth: 250,
      cellRendererSelector: params => {
        if (!params.data || !params.data.contact) return null;
        return buildCellRendererSelector(params, ProfileCell, {
          name: `${params.data.contact.firstName} ${params.data.contact.lastName}`,
          badgeLabel: params.data.profileType,
          email: params.data.email,
          phone: params.data.phone,
        });
      },
      valueGetter: params => {
        if (!params.data || !params.data.contact) return '';
        return `${params.data.contact.firstName} ${params.data.contact.lastName}`;
      },
    },
    {
      field: 'amountInvested',
      headerName: 'Amount Invested',
      valueFormatter: params => formatCurrency(params.value),
    },
    {field: 'location'},
    {field: 'tags'},
    {field: 'notes'},
    {field: 'profileType', hide: true},
    {
      field: 'createdAt',
      headerName: 'Created',
      cellRenderer: params => {
        if (!params.value) return '-';
        const date = new Date(params.value + 'T00:00:00');
        return date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      },
    },
  ];

  const filterDefinitions = [
    {
      label: 'Profile Type',
      columnKey: 'profileType',
      filterType: 'text',
      config: {
        options: [
          {key: 'Individual', label: 'Individual'},
          {key: 'Joint', label: 'Joint'},
          {key: 'Corporation', label: 'Corporation'},
          {key: 'Trust', label: 'Trust'},
          {key: 'Managed', label: 'Managed'},
        ],
        multiple: true,
      },
    },
    {
      label: 'Location',
      columnKey: 'location',
      filterType: 'text',
      config: {
        options: [
          {key: 'Toronto, ON', label: 'Toronto, ON'},
          {key: 'Arlington, VA', label: 'Arlington, VA'},
          {key: 'Ottawa, ON', label: 'Ottawa, ON'},
          {key: 'Los Angeles, CA', label: 'Los Angeles, CA'},
          {key: 'New York, NY', label: 'New York, NY'},
        ],
        multiple: true,
      },
    },
    {
      label: 'Amount Invested',
      columnKey: 'amountInvested',
      filterType: 'number',
      config: {
        prefix: '$',
      },
    },
    {
      label: 'Created Date',
      columnKey: 'createdAt',
      filterType: 'date',
      config: {},
    },
  ];

  // Mock server-side datasource
  const createMockDatasource = () => ({
    getRows: params => {
      const {startRow, endRow, filterModel, sortModel} = params.request;

      // Simulate server delay
      setTimeout(() => {
        let filteredData = [...contactsData];

        // Parse and apply filters from the advanced filter model
        if (filterModel) {
          filteredData = applyFilterModel(filteredData, filterModel);
        }

        // Apply sorting
        if (sortModel && sortModel.length > 0) {
          filteredData = applySortModel(filteredData, sortModel);
        }

        const rowsForPage = filteredData.slice(startRow, endRow);

        params.success({
          rowData: rowsForPage,
          rowCount: filteredData.length,
        });
      }, 300);
    },
  });

  // Helper to apply sort model to data
  const applySortModel = (data, sortModel) => {
    const sortedData = [...data];

    sortedData.sort((a, b) => {
      for (const {colId, sort} of sortModel) {
        const valueA = a[colId];
        const valueB = b[colId];

        // Handle null/undefined
        if (valueA === null && valueB === null) continue;
        if (valueA === undefined && valueB === undefined) continue;
        if (valueA === null || valueA === undefined)
          return sort === 'asc' ? -1 : 1;
        if (valueB === null || valueB === undefined)
          return sort === 'asc' ? 1 : -1;

        // Compare values
        let comparison = 0;
        if (typeof valueA === 'string' && typeof valueB === 'string') {
          comparison = valueA.localeCompare(valueB);
        } else {
          comparison = valueA < valueB ? -1 : valueA > valueB ? 1 : 0;
        }

        if (comparison !== 0) {
          return sort === 'asc' ? comparison : -comparison;
        }
      }
      return 0;
    });

    return sortedData;
  };

  // Helper to apply filter model to data
  const applyFilterModel = (data, model) => {
    if (!model) return data;

    if (model.filterType === 'join') {
      if (model.type === 'AND') {
        return model.conditions.reduce(
          (acc, condition) => applyFilterModel(acc, condition),
          data
        );
      } else if (model.type === 'OR') {
        const results = [];
        const seenIds = new Set();
        model.conditions.forEach(condition => {
          applyFilterModel(data, condition).forEach(row => {
            // Use id to deduplicate rows
            if (row && row.id && !seenIds.has(row.id)) {
              seenIds.add(row.id);
              results.push(row);
            }
          });
        });
        return results;
      }
    }

    // Single condition
    const {colId, type, filter} = model;
    return data.filter(row => {
      // Handle search column (searches across name/contact)
      if (colId === 'search') {
        const searchValue = filter.toLowerCase();
        return (
          `${row.contact.firstName?.toLowerCase()} ${row.contact.lastName?.toLowerCase()}`.includes(
            searchValue
          ) || row.email?.toLowerCase().includes(searchValue)
        );
      }

      const value = row[colId];
      if (type === 'contains') {
        return value?.toLowerCase().includes(filter.toLowerCase());
      }
      if (type === 'equals') {
        return value === filter;
      }
      if (type === 'greaterThanOrEqual') {
        // Handle number or date min filter
        if (value === null || value === undefined) return false;
        if (model.filterType === 'date') {
          const dateValue = new Date(value + 'T00:00:00');
          const filterDate = new Date(model.dateFrom + 'T00:00:00');
          return dateValue >= filterDate;
        }
        return value >= filter;
      }
      if (type === 'lessThanOrEqual') {
        // Handle number or date max filter
        if (value === null || value === undefined) return false;
        if (model.filterType === 'date') {
          const dateValue = new Date(value + 'T00:00:00');
          const filterDate = new Date(model.dateFrom + 'T00:00:00');
          return dateValue <= filterDate;
        }
        return value <= filter;
      }
      return true;
    });
  };

  export const meta = {
    title: 'Organisms/TableContext',
    component: TableContextProvider,
  };
</script>

<Story name="Client Side">
  <div class="w-full h-[600px]">
    <h2 class="text-lg font-semibold mb-4">
      Client-Side Table (Quick Filter Search)
    </h2>
    <TableContextProvider
      rowData={contactsData}
      columnDefs={contactsColumnDefs}
      {filterDefinitions}
      pagination={true}
      paginationPageSize={3}
    >
      <div class="mb-4 flex flex-col justify-between items-start gap-4">
        <div class="flex flex-row gap-2 items-center w-full">
          <Search placeholder="Search contacts..." />
          <AddFilterButton />
          <div class="ml-auto">
            <Pagination />
          </div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <FilterBadges />
        </div>
      </div>

      <div class="h-[400px] flex flex-row">
        <BaseTable />
      </div>
    </TableContextProvider>
  </div>
</Story>

<Story name="Server Side">
  <div class="w-full h-[600px]">
    <h2 class="text-lg font-semibold mb-4">
      Server-Side Table (Advanced Filter Search)
    </h2>
    <TableContextProvider
      datasource={createMockDatasource()}
      columnDefs={contactsColumnDefs}
      {filterDefinitions}
      pagination={true}
      paginationPageSize={3}
    >
      <div class="mb-4 flex flex-col justify-between items-start gap-4">
        <div class="flex flex-row gap-2 items-center w-full">
          <Search placeholder="Search contacts..." />
          <AddFilterButton />
          <div class="ml-auto">
            <Pagination />
          </div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <FilterBadges />
        </div>
      </div>

      <div class="h-[400px] flex flex-row">
        <BaseTable />
      </div>
    </TableContextProvider>
  </div>
</Story>

<Story name="Server Side (No Pagination)">
  <div class="w-full h-[600px]">
    <h2 class="text-lg font-semibold mb-4">
      Server-Side Table (Advanced Filter Search, No Pagination)
    </h2>
    <TableContextProvider
      datasource={createMockDatasource()}
      columnDefs={contactsColumnDefs}
      {filterDefinitions}
    >
      <div class="mb-4 flex flex-col justify-between items-start gap-4">
        <div class="flex flex-row gap-2 items-center w-full">
          <Search placeholder="Search contacts..." />
          <AddFilterButton />
          <div class="ml-auto">
            <Pagination />
          </div>
        </div>
        <div class="flex gap-2 flex-wrap">
          <FilterBadges />
        </div>
      </div>

      <div class="h-[400px] flex flex-row">
        <BaseTable />
      </div>
    </TableContextProvider>
  </div>
</Story>
