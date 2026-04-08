export type InfiniteScrollParams = {
  /** The threshold value to trigger the loadMore function */
  threshold: number;
  /** Whether the scroll is horizontal */
  isHorizontal: boolean;
  /** Whether there are more items to load */
  hasMore: boolean;
  /** The function to call when the threshold is reached */
  loadMore: () => Promise<void>;
};

export type InfiniteScroll = (
  node: HTMLElement,
  params: InfiniteScrollParams
) => {
  /** Called by Svelte internally when `node` is destroyed */
  destroy: () => void;
};

export const infiniteScroll: InfiniteScroll = (
  node,
  {threshold = 0, isHorizontal = false, hasMore, loadMore}
) => {
  let loaded = false;

  const handleScroll = (e: Event): void => {
    const element = e.target as HTMLElement;

    const offset = isHorizontal
      ? element.scrollWidth - element.clientWidth - element.scrollLeft
      : element.scrollHeight - element.clientHeight - element.scrollTop;

    if (offset <= threshold) {
      if (!loaded && hasMore) loadMore();

      loaded = true;
    } else {
      loaded = false;
    }
  };

  node.addEventListener('scroll', handleScroll, false);
  node.addEventListener('resize', handleScroll, false);

  return {
    destroy() {
      node.removeEventListener('scroll', handleScroll);
      node.removeEventListener('resize', handleScroll);
    },
  };
};
