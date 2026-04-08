<script lang="ts">
  import TabItem from 'Components/dashboard/Tab/TabItem.svelte';
  import HorizontalScrollButtons from 'Components/ui/dashboard/HorizontalScrollButtons.svelte';
  import type {Enterprise} from 'Store/enterpriseTabStore';
  import {onMount} from 'svelte';
  export let companiesCount: number;
  export let enterprises: Enterprise[] = [];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let scrollList: any;

  let showRight = false;
  let showLeft = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let debounceResizeCallback: any;

  // allow user to finish resizing screen before recomputing button visibility
  const debounceButtonVisibility = () => {
    clearTimeout(debounceResizeCallback);
    debounceResizeCallback = setTimeout(() => {
      updateButtonVisibility();
    }, 300);
  };

  // show or hide horizontal scroll buttons
  const updateButtonVisibility = () => {
    if (scrollList.scrollWidth > scrollList.clientWidth) {
      // scrollWidth - 1 b/c scrollLeft & clientWidth may have rounding errors, causing the button to not disappear
      showRight =
        scrollList.scrollLeft + scrollList.clientWidth <
        scrollList.scrollWidth - 1;
      showLeft = scrollList.scrollLeft > 0;
    } else {
      showLeft = showRight = false;
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const scrollHandler = (customEvent: any) => {
    const newLeftPos =
      scrollList.scrollLeft + (customEvent.detail.left ? -300 : 300);
    scrollList.scrollTo({
      left: newLeftPos,
      behavior: 'smooth',
    });
  };

  onMount(() => {
    updateButtonVisibility();
  });
</script>

<div class="tabs-container" data-testid="dashboard-tabs-list">
  <div
    data-testid="scrolling-enterprises"
    bind:this={scrollList}
    class="tabs-scrolling"
    on:scroll={updateButtonVisibility}
  >
    <TabItem {companiesCount} />
    {#each enterprises as enterprise}
      <TabItem {enterprise} />
    {/each}
    <HorizontalScrollButtons
      {showLeft}
      {showRight}
      on:scrollClicked={scrollHandler}
    />
  </div>
</div>

<svelte:window on:resize={debounceButtonVisibility} />

<style lang="postcss">
  .tabs-container {
    display: flex;
    border-bottom: 1px solid #e0dfdc;
    position: relative;

    & .tabs-scrolling {
      overflow-x: scroll;
      display: flex;
      -webkit-overflow-scrolling: touch;
      -ms-overflow-style: none;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }
    }
  }
</style>
