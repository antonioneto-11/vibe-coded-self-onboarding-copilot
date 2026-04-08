<script lang="ts">
  export let value: string;
  export let setTooltip: Function;

  let element: HTMLElement | null = null;

  $: if (element) {
    setTooltip(value, () => element.scrollWidth > element.clientWidth);
  }
</script>

<div class="flex">
  <span class="truncate" bind:this={element}>{value || ''}</span>
</div>
