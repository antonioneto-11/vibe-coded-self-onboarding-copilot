<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import PieChart from 'Catalyst/components/BarChart/PieChart/PieChart.svelte';
  import {dataWithDefaultLegend} from 'Mocks/apexcharts/chartsData.ts';

  export const meta = {
    title: 'DesignSystem/BarChart/PieChart',
    component: PieChart,
  };
</script>

<Template let:args>
  <PieChart {...args} />
</Template>

<Story name="With default legend" args={{data: dataWithDefaultLegend}} />
<Story
  name="With custom legend"
  args={{data: {...dataWithDefaultLegend, showDefaultLegend: false}}}
/>
