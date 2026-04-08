<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {FilterBadge} from './index';

  export const meta = {
    title: 'Molecules/FilterBadge',
    component: FilterBadge,
  };
</script>

<script lang="ts">
  const mockFilter = {
    value: 'dealTitle',
    label: 'Deal Title',
  };

  const mockFilterAvailableValues = [
    'Acme Robotics',
    'Beacon BioHealth',
    'Catalyst Capital',
    'Delta Logistics',
    'Evergreen Renewables',
    'Frontier Aerospace',
    'Gravity Labs',
    'Harbor Fintech',
    'Ironclad Manufacturing',
    'Juniper Analytics',
    'Kinetic Mobility',
    'Lighthouse Learning',
    'Monarch Biotech',
    'Northwind Commerce',
    'Opal Cybersecurity',
    'Pioneer Ventures',
    'Quantum Sensors',
    'Riverstone Foods',
    'Skyline Automation',
    'TerraFusion Agriculture',
    'Umbra Security',
    'Valiant Robotics',
    'Willow Healthcare',
    'Xenith Cloud',
    'YieldWorks Finance',
    'Zenith Energy Storage',
  ];

  const handleFilterRemoved = event => {
    console.log('Filter removed:', event.detail);
  };

  let pending = true;

  const handleAddOption = event => {
    console.log('Option added:', event.detail);
    pending = false;
  };

  const handleRemoveOption = event => {
    console.log('Option removed:', event.detail);
  };

  const handleBulkSelect = event => {
    console.log('Bulk select:', event.detail);
  };
</script>

<Template>
  <div class="space-y-8 p-4">
    <div>
      <h3 class="text-lg font-semibold mb-4">Default FilterBadge</h3>
      <FilterBadge
        filter={mockFilter}
        filterAvailableValues={mockFilterAvailableValues}
        on:filterRemoved={handleFilterRemoved}
        on:addOption={handleAddOption}
        on:removeOption={handleRemoveOption}
      />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Empty Options</h3>
      <div class="flex flex-wrap gap-4">
        <FilterBadge
          filter={{value: 'emptyFilter', label: 'Empty Filter'}}
          filterAvailableValues={[]}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={{value: 'emptyFilter', label: 'Empty Filter'}}
          filterAvailableValues={[]}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
          ping
        />
        <FilterBadge
          filter={{value: 'emptyFilter', label: 'Empty Filter'}}
          filterAvailableValues={[]}
          pending
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={{value: 'emptyFilter', label: 'Empty Filter'}}
          filterAvailableValues={[]}
          pending
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
          ping
        />
      </div>
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Different Filter Types</h3>
      <div class="flex flex-wrap gap-4">
        <FilterBadge
          filter={{value: 'investmentType', label: 'Investment Type'}}
          filterAvailableValues={['Equity', 'Debt', 'Convertible', 'SAFE']}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={{value: 'status', label: 'Status'}}
          filterAvailableValues={['Active', 'Closed', 'Draft', 'Pending']}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={{value: 'industry', label: 'Industry'}}
          filterAvailableValues={[
            'Technology',
            'Healthcare',
            'Finance',
            'Real Estate',
            'Manufacturing',
          ]}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={{value: 'industry', label: 'Industry'}}
          filterAvailableValues={[
            'Technology',
            'Healthcare',
            'Finance',
            'Real Estate',
            'Manufacturing',
          ]}
          bind:pending
          multiple={false}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
      </div>
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Single Select FilterBadge</h3>
      <div class="flex flex-wrap gap-4">
        <FilterBadge
          filter={mockFilter}
          filterAvailableValues={mockFilterAvailableValues}
          multiple={false}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
        <FilterBadge
          filter={mockFilter}
          filterAvailableValues={mockFilterAvailableValues}
          multiple={false}
          on:filterRemoved={handleFilterRemoved}
          on:addOption={handleAddOption}
          on:removeOption={handleRemoveOption}
        />
      </div>
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">
        Single Select FilterBadge fit content to width
      </h3>
      <FilterBadge
        filter={mockFilter}
        filterAvailableValues={mockFilterAvailableValues}
        multiple={false}
        on:filterRemoved={handleFilterRemoved}
        on:addOption={handleAddOption}
        on:removeOption={handleRemoveOption}
        fitContent
      />
    </div>
  </div>
</Template>

<Story name="Overview" />

<Story name="Searchable">
  <div class="space-y-8 p-4 h-96">
    <h3 class="text-lg font-semibold mb-4">Searchable FilterBadge</h3>
    <FilterBadge
      filter={mockFilter}
      filterAvailableValues={mockFilterAvailableValues}
      searchable
      on:filterRemoved={handleFilterRemoved}
      on:addOption={handleAddOption}
      on:removeOption={handleRemoveOption}
    />
  </div>

  <div class="space-y-8 p-4 h-96">
    <h3 class="text-lg font-semibold mb-4">Single Select FilterBadge</h3>
    <FilterBadge
      filter={mockFilter}
      filterAvailableValues={mockFilterAvailableValues}
      searchable
      multiple={false}
      on:filterRemoved={handleFilterRemoved}
      on:addOption={handleAddOption}
      on:removeOption={handleRemoveOption}
    />
  </div>
</Story>

<Story name="WithBulkActions">
  <div class="space-y-4 p-4 h-96">
    <h3 class="text-lg font-semibold">FilterBadge with bulk actions</h3>
    <p class="text-sm text-gray-600">
      Open the menu to see <strong>Select all</strong> and
      <strong>Reset to default</strong> (defaults: Acme Robotics, Beacon BioHealth).
    </p>
    <FilterBadge
      filter={mockFilter}
      filterAvailableValues={mockFilterAvailableValues}
      showBulkActions={true}
      defaultCheckedValues={['Acme Robotics', 'Beacon BioHealth']}
      on:filterRemoved={handleFilterRemoved}
      on:addOption={handleAddOption}
      on:removeOption={handleRemoveOption}
      on:bulkSelect={handleBulkSelect}
    />
  </div>
</Story>
