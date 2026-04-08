<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import HorizontalBarChart from './HorizontalBarChart.svelte';

  const data = [
    {
      label: 'Overfunded',
      value: 1000,
      action: {label: 'Button', onClick: () => {}},
    },
    {
      label: 'Funds in transit',
      value: 1500,
      action: {label: 'Button', onClick: () => {}},
    },
    {
      label: 'Pending review',
      value: 2000,
      action: {label: 'Button', onClick: () => {}},
    },
    {
      label: 'Pending closing',
      value: 1750,
      action: {label: 'Button', onClick: () => {}},
    },
    {
      label: 'Countersign Ready',
      value: 1500,
      action: {label: 'Button', onClick: () => {}},
    },
    {
      label: 'Accepted funds',
      value: 1000,
      action: {label: 'Button', onClick: () => {}},
    },
  ];

  export const meta = {
    title: 'DesignSystem/BarChart/Horizontal/HorizontalBarChart',
    component: HorizontalBarChart,
  };
</script>

<Template let:args>
  <div style="width: 100%; height: 19rem; margin: auto;">
    <HorizontalBarChart {...args} />
  </div>
</Template>

<Story name="Deafult" args={{data}} />
