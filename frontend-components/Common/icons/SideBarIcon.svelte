<script lang="ts">
  import ChartLine from './ChartLine.svelte';
  import Gear from './Gear.svelte';
  import Speaker from './Speaker.svelte';
  import Members from './Members.svelte';
  import PieChart from './PieChart.svelte';
  import Community from './Community.svelte';

  // To mantain consistency, import each icon you need to use and add it to icons object below
  const icons = {ChartLine, Gear, Speaker, Members, PieChart, Community};

  export let icon: string;

  $: activeIcon = icons[icon];
</script>

{#if activeIcon}
  <svelte:component this={activeIcon} />
{/if}
