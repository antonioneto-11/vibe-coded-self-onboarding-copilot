<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {Timeline} from '.';
  import HistoricalForecasting from 'Components/deals/analytics/DealForecasting/HistoricalForecasting.svelte';
  import {mockHistoricalData} from 'Mocks/deals/analytics/dealForecasting';

  export const meta = {
    title: 'Molecules/Timeline',
    component: Timeline,
  };
</script>

<Template>
  <div class="flex flex-row gap-10">
    <div class="flex flex-col items-start space-y-4 mt-2">
      <Timeline items={mockHistoricalData} position="right">
        <div slot="content" let:item>
          <HistoricalForecasting stats={item.stats} />
        </div>
      </Timeline>
    </div>
  </div>
</Template>

<Story name="Overview" />
