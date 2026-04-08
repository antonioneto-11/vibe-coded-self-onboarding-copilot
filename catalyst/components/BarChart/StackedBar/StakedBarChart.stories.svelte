<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import StakedBarChart from 'Catalyst/components/BarChart/StackedBar/StakedBarChart.svelte';

  const data = [
    {
      'stacked-title': 'Group Name',
      'line-1': 3840,
      'line-2': 1920,
      'line-3': 960,
      'line-4': 400,
      'line-5': 9160,
      'line-6': 2400,
    },
  ];

  export const meta = {
    title: 'DesignSystem/BarChart/Stacked/StakedBarChart',
    component: StakedBarChart,
  };
</script>

<Template let:args>
  <div style="display: flex;">
    <StakedBarChart {...args} />
  </div>
</Template>

<Story name="Default" args={{data}} />
