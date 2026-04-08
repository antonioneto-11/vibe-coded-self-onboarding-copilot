<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import VerticalBarChart from 'Catalyst/components/BarChart/Vertical/VerticalBarChart.svelte';

  const data = [
    {
      label: 'Started purchase',
      value: 20000,
      description: 'This is a description',
    },
    {
      label: 'Entering contacts',
      value: 20000,
      description: 'This is a description',
    },
    {
      label: 'Investor information',
      value: 20000,
      description: 'This is a description',
    },
    {
      label: 'Submitting payment',
      value: 20000,
      description: 'This is a description',
    },
    {
      label: 'Incoming payments',
      value: 20000,
      description: 'This is a description',
    },
  ];

  export const meta = {
    title: 'DesignSystem/BarChart/Vertical/VerticalBarChart',
    component: VerticalBarChart,
  };
</script>

<Template let:args>
  <div style="width: 100%; height: 10rem;">
    <VerticalBarChart {...args} />
  </div>
</Template>

<Story name="Deafult" args={{data}} />
<Story name="With PopOver" args={{data, hasTooltip: true}} />
<Story name="With custom format" args={{data, format: v => `$ ${v}`}} />
<Story name="Without Y axis label" args={{data, leftLabel: false}} />
<Story name="With custom top value" args={{data, topValue: 58000}} />
<Story
  name="With custom bottom label"
  args={{data, bottomLabel: 'Custom label'}}
/>
<Story name="With custom fill" args={{data, fill: 'red'}} />
