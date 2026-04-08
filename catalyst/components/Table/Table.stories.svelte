<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import ProfileCell from 'Catalyst/components/Table/CellComponents/ProfileCell/ProfileCell.svelte';
  import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
  import Table from './Table.svelte';

  const contactsData = [
    {
      contact: 'Olivia Rhye',
      profileType: 'Individual',
      amountInvested: '$ 23,750',
      location: 'Toronto, ON',
      tags: '506C Deal',
      email: 'olivia@example.com',
      phone: '123-456-7890',
    },
    {
      contact: 'Phoenix Baker',
      profileType: 'Joint',
      amountInvested: '$ 100,000',
      location: 'Arlington, VA',
      tags: '506C Deal, Top Investor',
      notes: 'Interested in future rounds with us!',
      email: 'phoenix@example.com',
    },
    {
      contact: 'Ahmad George',
      profileType: 'Corporation',
      amountInvested: '$ 50,000',
      location: 'Toronto, ON',
      tags: 'Top Investor',
      email: 'ahmad@example.com',
      phone: '123-456-7890',
    },
    {
      contact: 'Leo Westervelt',
      profileType: 'Trust',
      amountInvested: '-',
      location: 'Ottawa, ON',
      tags: 'Final step of funnel',
      email: 'leo@example.com',
      phone: '123-456-7890',
    },
    {
      contact: 'Paityn Stanton',
      profileType: 'Managed',
      amountInvested: '-',
      location: 'Toronto, ON',
      tags: 'Final step of funnel',
      email: 'paityn@example.com',
    },
  ];

  const alternativeContactsData = [
    {
      contact: 'New Contact',
      amountInvested: '-',
      location: 'Toronto, ON',
      tags: 'New Lead',
      email: 'newcontact@example.com',
      phone: '123-456-7890',
    },
    {
      contact: 'Another Contact',
      amountInvested: '$ 75,000',
      location: 'Vancouver, BC',
      tags: 'VIP',
      notes: 'Follow up next week',
      email: 'anothercontact@example.com',
      phone: '123-456-7890',
    },
  ];

  const dealsData = [
    {
      dealTitle: 'Series 506c Funding',
      dealType: 'Reg 506c',
      pricePerSecurity: '$10.00',
      security: 'Preferred Stock',
    },
    {
      dealTitle: 'Seed Round',
      dealType: 'Reg CF',
      pricePerSecurity: '$5.50',
      security: 'SAFE',
    },
    {
      dealTitle: 'Bridge Round',
      dealType: 'Reg A',
      pricePerSecurity: '$8.25',
      security: 'Convertible Note',
    },
    {
      dealTitle: 'My 506c Funding',
      dealType: 'Reg 506c',
      pricePerSecurity: '$15.75',
      security: 'Preferred Stock',
    },
    {
      dealTitle: 'Pre-IPO Round',
      dealType: 'Reg A+',
      pricePerSecurity: '$22.00',
      security: 'Common Stock',
    },
  ];

  const contactsColumnDefs = [
    {
      field: 'contact',
      minWidth: 250,
      cellRendererSelector: params =>
        buildCellRendererSelector(params, ProfileCell, {
          name: params.data.contact,
          badgeLabel: params.data.profileType,
          email: params.data.email,
          phone: params.data.phone,
        }),
    },
    {field: 'amountInvested'},
    {field: 'location'},
    {field: 'tags'},
    {field: 'notes'},
  ];

  const alternativeContactsColumnDefs = [
    {field: 'contact'},
    {field: 'amountInvested'},
    {field: 'location'},
    {field: 'tags'},
  ];

  const dealsColumnDefs = [
    {field: 'dealTitle'},
    {field: 'dealType'},
    {field: 'pricePerSecurity'},
    {field: 'security'},
  ];

  const contactsSummaryFooter = {
    contact: '5 contacts',
    amountInvested: '$ 173,750',
    location: '3 locations',
    tags: '2 Top Investors',
  };

  const alternativeContactsSummaryFooter = {
    contact: '2 contacts',
    amountInvested: '$ 75,000',
    location: '2 locations',
    tags: '1 VIP, 1 New Lead',
  };

  const dealsSummaryFooter = {
    dealTitle: '5 deals',
    dealType: '3 types',
    pricePerSecurity: 'Avg: $12.30',
    security: '4 securities',
  };

  const toggleRowData = currentData => {
    return currentData === contactsData
      ? alternativeContactsData
      : contactsData;
  };

  const toggleColumnDefs = currentDefs => {
    return currentDefs === contactsColumnDefs
      ? alternativeContactsColumnDefs
      : contactsColumnDefs;
  };

  export const meta = {
    title: 'Organisms/Table',
    component: Table,
  };
</script>

<script>
  let interactiveRowData = contactsData;
  let interactiveColumnDefs = contactsColumnDefs;
  let interactiveSummaryFooter = contactsSummaryFooter;
  let showFooter = true;

  const handleToggleRowData = () => {
    interactiveRowData = toggleRowData(interactiveRowData);
    interactiveSummaryFooter =
      interactiveRowData === contactsData
        ? contactsSummaryFooter
        : alternativeContactsSummaryFooter;
  };

  const handleToggleColumnDefs = () => {
    interactiveColumnDefs = toggleColumnDefs(interactiveColumnDefs);
  };

  const handleToggleFooter = () => {
    showFooter = !showFooter;
  };

  $: currentFooter = showFooter ? interactiveSummaryFooter : null;
</script>

<Template let:args>
  <div class="w-full h-[500px] flex flex-row">
    <Table
      rowData={args.rowData}
      columnDefs={args.columnDefs}
      summaryFooter={args.summaryFooter}
    />
  </div></Template
>

<Story name="Interactive Table">
  <div class="mb-4 flex gap-4 flex-wrap">
    <button
      class="border border-gray-300 rounded-md p-2 hover:bg-gray-100"
      on:click={handleToggleRowData}
    >
      Toggle Row Data
    </button>

    <button
      class="border border-gray-300 rounded-md p-2 hover:bg-gray-100"
      on:click={handleToggleColumnDefs}
    >
      Toggle Column Definitions
    </button>

    <button
      class="border border-gray-300 rounded-md p-2 hover:bg-gray-100"
      on:click={handleToggleFooter}
    >
      {showFooter ? 'Hide' : 'Show'} Summary Footer
    </button>
  </div>

  <div class="w-full h-[500px] flex flex-row">
    <Table
      rowData={interactiveRowData}
      columnDefs={interactiveColumnDefs}
      summaryFooter={currentFooter}
    />
  </div>
</Story>

<Story
  name="Contacts Table"
  args={{
    rowData: contactsData,
    columnDefs: contactsColumnDefs,
  }}
/>

<Story
  name="Contacts Table with Summary"
  args={{
    rowData: contactsData,
    columnDefs: contactsColumnDefs,
    summaryFooter: contactsSummaryFooter,
  }}
/>

<Story
  name="Deals Table"
  args={{
    rowData: dealsData,
    columnDefs: dealsColumnDefs,
  }}
/>

<Story
  name="Deals Table with Summary"
  args={{
    rowData: dealsData,
    columnDefs: dealsColumnDefs,
    summaryFooter: dealsSummaryFooter,
  }}
/>

<Story
  name="Empty Table"
  args={{
    rowData: [],
    columnDefs: contactsColumnDefs,
  }}
/>

<Story name="Single Row Selection (Default)">
  <div class="w-full">
    <Table
      rowData={contactsData}
      columnDefs={contactsColumnDefs}
      summaryFooter={contactsSummaryFooter}
    />
  </div>
</Story>

<Story name="Multi Row Selection">
  <div class="w-full h-[500px] flex flex-row">
    <Table
      rowData={contactsData}
      columnDefs={contactsColumnDefs}
      summaryFooter={contactsSummaryFooter}
      multiRowSelection
    />
  </div>
</Story>

<Story name="Multi Row Selection - No Checkbox">
  <div class="w-full h-[500px] flex flex-row">
    <Table
      rowData={contactsData}
      columnDefs={contactsColumnDefs}
      summaryFooter={contactsSummaryFooter}
      multiRowSelection
      disableRowSelection
    />
  </div>
</Story>

<Story name="Single Row Selection - No Checkbox">
  <div class="w-full h-[500px] flex flex-row">
    <Table
      rowData={contactsData}
      columnDefs={contactsColumnDefs}
      summaryFooter={contactsSummaryFooter}
      disableRowSelection
    />
  </div>
</Story>
