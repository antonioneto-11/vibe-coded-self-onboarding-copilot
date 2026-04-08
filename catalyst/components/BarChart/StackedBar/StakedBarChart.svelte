<script>
  import {LayerCake, Svg, flatten, stack} from 'layercake';
  import {scaleBand, scaleOrdinal} from 'd3-scale';
  import {dataColorSet} from 'Utility/incomingPaymentsColorSet';
  import Row from 'Catalyst/components/BarChart/StackedBar/Components/Row.svelte';

  export let data = [];

  const xKey = [0, 1];
  const yKey = 'stacked-title';
  const zKey = 'key';

  $: seriesColors = dataColorSet.slice(
    dataColorSet.length - stackedData.length
  );
  $: seriesNames = Object.keys(data[0]).filter(d => d !== yKey);
  $: stackedData = stack(data, seriesNames);
</script>

<div class="chart-container" data-testid="stacked-bar-chart">
  <LayerCake
    x={xKey}
    y={d => d.data[yKey]}
    z={zKey}
    yScale={scaleBand().paddingInner(0)}
    zScale={scaleOrdinal()}
    zDomain={seriesNames}
    zRange={seriesColors}
    flatData={flatten(stackedData)}
    data={stackedData}
  >
    <Svg>
      <Row />
    </Svg>
  </LayerCake>
</div>

<style lang="scss">
  .chart-container {
    width: 100%;
    height: auto;
    min-height: 2.6rem;
    padding: 0.25rem;
  }
</style>
