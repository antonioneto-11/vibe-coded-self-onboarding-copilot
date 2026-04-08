import {get} from 'svelte/store';
import {wholeContext} from 'Store/userContextsStore';
import {currentUser} from 'Store/currentUserStore';
import type {InfiniteScrollParams} from 'Utility/element/infiniteScroll';
import {getAllEntities} from 'Utility/newIssuerNavigation/userContextManager';

export const searchMore = (): InfiniteScrollParams => {
  const user = get(currentUser);

  const loadMore = async () => {
    const wholeContextStore = get(wholeContext);
    const hasMore = wholeContextStore?.page < wholeContextStore?.totalPages;
    if (!hasMore) return;

    await getAllEntities(user.id, {
      page: wholeContextStore?.page + 1,
      shortList: false,
    });
  };

  return {
    threshold: 100,
    isHorizontal: false,
    hasMore: true,
    loadMore,
  };
};
