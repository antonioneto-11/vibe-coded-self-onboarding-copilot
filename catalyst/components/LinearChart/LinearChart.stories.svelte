<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import LinearChart from 'Catalyst/components/LinearChart/LinearChart.svelte';
  import {data} from 'Mocks/apexcharts/chartsData';

  export const meta = {
    title: 'DesignSystem/LinearChart',
    component: LinearChart,
  };
</script>

<Template let:args>
  <LinearChart {...args} />
</Template>

<Story name="Default" args={{data}} />
