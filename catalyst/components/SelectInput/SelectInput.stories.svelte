<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {SelectInput} from '.';

  export const meta = {
    title: 'Molecules/SelectInput',
    component: SelectInput,
  };

  const options = [
    {
      value: 'Net Worth',
      label: 'Net Worth',
      description:
        'Assets totalling over $1 million, excluding primary residence (individually or with spouse or partner)',
    },
    {
      value: 'Annual Income',
      label: 'Annual Income',
      description:
        'Income over $200,000 (individually) or $300,000 (with spouse or partner) in last two years, and reasonably expects the same for the current year',
    },
    {
      value: 'Designated accredited investor',
      label: 'Designated accredited investor',
      description:
        'Investment professionals in good standing holding the general securities representative license (Series 7), the investment adviser representative license (Series 65), or the private securities offerings representative license (Series 82)',
    },
    {
      value: 'Professional Certification',
      label: 'Professional Certification',
      description:
        'Hold valid Series 7, Series 65, or Series 82 licenses in good standing',
    },
    {
      value: 'Investment Experience',
      label: 'Investment Experience',
      description:
        'Private fund investment experience as an executive officer, director, trustee, or general partner of the fund issuer',
    },
    {
      value: 'Business Ownership',
      label: 'Business Ownership',
      description: 'Own and operate a business with over $5 million in assets',
    },
    {
      value: 'Investment Entity',
      label: 'Investment Entity',
      description:
        'Banks, insurance companies, registered investment companies, business development companies, or small business investment companies',
    },
  ];
</script>

<script lang="ts">
  const handleSelect = (event: CustomEvent<{value: string; label: string}>) => {
    console.log({value: event.detail.value, label: event.detail.label});
  };
</script>

<Template let:args>
  <div dir="ltr" class="grid grid-cols-4 gap-8 pb-16">
    <SelectInput
      {options}
      labelText="Select a value"
      on:select={handleSelect}
      {...args}
    />
    <SelectInput
      {options}
      placeholder="This is a placeholder"
      labelText="Select a value"
      on:select={handleSelect}
      {...args}
    />
    <SelectInput {options} placeholder="This is a placeholder" {...args} />
    <SelectInput
      {options}
      labelText="Select a value"
      placeholder="This is a placeholder"
      value={options[0]}
      {...args}
    />
    <SelectInput {options} invalid labelText="Select a value" {...args} />
    <SelectInput
      {options}
      invalid
      labelText="Select a value"
      placeholder="This is a placeholder"
      {...args}
    />
    <SelectInput
      {options}
      invalid
      placeholder="This is a placeholder"
      {...args}
    />
    <SelectInput
      {options}
      invalid
      labelText="Select a value"
      placeholder="This is a placeholder"
      value={options[0]}
      {...args}
    />
    <SelectInput
      {options}
      invalid
      labelText="Select a value"
      placeholder="This is a placeholder"
      value={options[0]}
      {...args}
    />
    <SelectInput {options} disabled labelText="Select a value" {...args} />
    <SelectInput
      {options}
      disabled
      placeholder="This is a placeholder"
      {...args}
    />
    <SelectInput {options} disabled value={options[0]} {...args} />
  </div>
</Template>

<Story name="Default" args={{}} />
<Story name="Filled 40dp" args={{size: '40dp', style: 'filled'}} />
<Story name="Filled 56dp" args={{size: '56dp', style: 'filled'}} />
